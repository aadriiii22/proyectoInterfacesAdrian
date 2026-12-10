import { useEffect, useMemo, useState } from "react";
import { api } from "./modelo/api";
import type { Pez, NuevoPez } from "./modelo/tipos";
import Tabla from "./components/Tabla";
import Formulario from "./components/Formulario";
import PezCard from "./components/PezCard";
import Reloj from "./components/Reloj";
import Modal from "./components/Modal";
import { colorDeAgua } from "./modelo/colorAgua";

export default function App() {
  const [modalidad, setModalidad] = useState(localStorage.getItem("modalidad") ?? "todos");
  const [buscador, setBuscador] = useState(localStorage.getItem("filtro") ?? "");
  const [buscadorDebounce, setBuscadorDebounce] = useState(buscador);
  const [listaPeces, setListaPeces] = useState<Pez[]>([]);


  const [cargando, setCargando] = useState(true);
  const [errorApi, setErrorApi] = useState<string | null>(null);
  const [recargar, setRecargar] = useState(0);

  const [pezEditando, setPezEditando] = useState<Pez | null>(null);

  const [vista, setVista] = useState<"tabla" | "cards">("tabla");

// Buscador Retardado
  useEffect(() => {
    localStorage.setItem("filtro", buscador);
    const timer = window.setTimeout(() => {
      setBuscadorDebounce(buscador);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [buscador]);

  // LocalStorage de la Modalidad
  useEffect(() => {
    localStorage.setItem("modalidad", modalidad);
  }, [modalidad]);

  // Filtrar Selección
  const filtradas = useMemo(() => {
    const texto = buscadorDebounce.toLocaleLowerCase();
    const mod = modalidad.toLocaleLowerCase();

    return listaPeces.filter(
      (p) =>
        p.especie.toLocaleLowerCase().includes(texto) &&
        (mod === "todos" || p.tecnica.toLocaleLowerCase() === mod)
    );
  }, [listaPeces, buscadorDebounce, modalidad]);

  

  useEffect(() => {
    const controller = new AbortController();

    async function cargarPeces() {
      setCargando(true);
      setErrorApi(null);
      try {
        const datos = await api.listar(controller.signal);
        setListaPeces(datos);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setErrorApi((err as Error).message);
        }
      } finally {
        setCargando(false);
      }
    }
    void cargarPeces();
    return () => controller.abort();
  }, [recargar]);

  
  function handleSeleccionarEditar(id: string) {
    const encontrado = listaPeces.find((p) => p.id === id) ?? null;
    setPezEditando(encontrado);
  }

  async function handleCrear(nuevoPez: NuevoPez) {
    setErrorApi(null);
    try {
      await api.crear(nuevoPez);
      setRecargar((n) => n + 1);
    } catch (err) {
      setErrorApi((err as Error).message);
    }
  }

  async function handleEditar(id: string, datos: NuevoPez) {
    setErrorApi(null);
    try {
      await api.actualizar(id, datos);
      setPezEditando(null);
      setRecargar((n) => n + 1);
    } catch (err) {
      setErrorApi((err as Error).message);
    }
  }

  async function handleBorrar(id: string) {
    setErrorApi(null);
    try {
      await api.eliminar(id);
      if (pezEditando?.id === id) {
        setPezEditando(null);
      }
      setRecargar((n) => n + 1);
    } catch (err) {
      setErrorApi((err as Error).message);
    }
  }

  /* Modal */
  const [pezModal, setPezModal] = useState<Pez | null>(null);

  {/** Emojis "https://es.piliapp.com/emoji/list/check-mark/" **/}
  return (
    
    <>

    <Modal abierto={pezModal !== null} onCerrar={() => setPezModal(null)} titulo={pezModal?.especie ?? ""} tamano="lg" >
          {pezModal && (
              <div>
                <p><strong>ID:</strong> {pezModal.id} kg</p>
                <p><strong>Peso:</strong> {pezModal.pesoKg} kg</p>
                <p><strong>Longitud:</strong> {pezModal.longitudCm} cm</p>
                <p><strong>Técnica:</strong> {pezModal.tecnica}</p>
                <p><strong>Tipo de agua:</strong> <span  style={{ color: colorDeAgua(pezModal.tipoAgua)}}>{pezModal.tipoAgua}</span></p>
                <p><strong>Captura y suelta:</strong> {pezModal.esCapturaYSuelta ? "✅ Sí" : "❌ No"}</p>
                <p><strong>Zona:</strong> {pezModal.zonaId}</p>
                {pezModal.notas && <p><strong>Notas:</strong> {pezModal.notas}</p>}
              </div>
            )}
        </Modal>

      <header>
        <div style={{display:"flex", justifyContent:"space-between"}}>
          <h1>Adrian Club de Pesca</h1>
          <Reloj/>
          
        </div>
          <h2>Buscador y Filtro</h2>
          <input value={buscador} onChange={(e) => setBuscador(e.target.value)}
            placeholder="Buscar especie..." />
          
          <select value={modalidad} onChange={(e) => setModalidad(e.target.value)} >
            <option value="todos">Todos</option>
            <option value="Spinning">Spinning</option>
            <option value="Surfcasting">Surfcasting</option>
            <option value="Mosca">Mosca</option>
            {/* Realizar un map con un set, para mostrar las técnicas */}
          </select>
          <button onClick={() => {setModalidad("todos"); setBuscador("");}}>Limpiar Filtros</button>
      </header>

      <main>
        {errorApi && <p><strong>Error: {errorApi}</strong></p>}

        <Formulario pezEditando={pezEditando} 
          onCrear={handleCrear} onEditar={handleEditar}
          onBorrar={handleBorrar} onCancelar={() => setPezEditando(null)} />

        <h2>Tabla De Peces Disponibles:</h2>
          <div>
          <button type="button" onClick={() => setVista("tabla")}>
            Ver Tabla
          </button>
          <button type="button" onClick={() => setVista("cards")}>
            Ver Cards
          </button>
        </div>
        <br/>
        
        {cargando ? (
          <p><strong>Cargando...</strong></p>
          ) : filtradas.length === 0 ? (
          <p><strong>No se han encontrado resultados</strong></p>
          ) : vista === "tabla" ? (
          <Tabla lista={filtradas}
            onSeleccionarEdicion={(id) => handleSeleccionarEditar(id)}
            onEliminar={(id) => handleBorrar(id)}
            onModal={(id) => setPezModal(listaPeces.find((p) => p.id === id) ?? null)}/>
          ) : (
          <div>
            {filtradas.map((p) => (
              <PezCard key={p.id} pez={p}
                onSeleccionarEdicion={(id) => handleSeleccionarEditar(id)}
                onEliminar={(id) => handleBorrar(id)}/>
            ))}
          </div>
      )}
      </main>
    </>
  );
}