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
  const [pezModal, setPezModal] = useState<Pez | null>(null);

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

  return (
    <div className="min-h-screen bg-[#0B192C] text-slate-100 p-4 md:p-6">
      <Modal abierto={pezModal !== null} onCerrar={() => setPezModal(null)} titulo={pezModal?.especie ?? ""} tamano="lg">
        {pezModal && (
          <div className="space-y-3">
            <p><strong>ID:</strong> {pezModal.id}</p>
            <p><strong>Peso:</strong> <span className="tabular-nums">{pezModal.pesoKg}</span> kg</p>
            <p><strong>Longitud:</strong> <span className="tabular-nums">{pezModal.longitudCm}</span> cm</p>
            <p><strong>Técnica:</strong> {pezModal.tecnica}</p>
            <p><strong>Tipo de agua:</strong> <span style={{ color: colorDeAgua(pezModal.tipoAgua) }}>{pezModal.tipoAgua}</span></p>
            <p><strong>Captura y suelta:</strong> {pezModal.esCapturaYSuelta ? "✅ Sí" : "❌ No"}</p>
            <p><strong>Zona:</strong> {pezModal.zonaId}</p>
            {pezModal.notas && <p><strong>Notas:</strong> {pezModal.notas}</p>}
          </div>
        )}
      </Modal>

      <header className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          <h1 className="text-3xl font-bold text-sky-400">Adrian Club de Pesca</h1>
          <Reloj />
        </div>
        
        <div className="bg-[#132A46] p-4 rounded-xl border border-cyan-900/50 space-y-4">
          <h2 className="text-lg font-semibold">Filtros</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              className="flex-1 p-2 rounded-lg bg-slate-900 border border-slate-700 focus:ring-2 focus:ring-sky-400 focus:outline-none"
              value={buscador} 
              onChange={(e) => setBuscador(e.target.value)}
              placeholder="Buscar especie..." 
            />
            <select 
              className="p-2 rounded-lg bg-slate-900 border border-slate-700"
              value={modalidad} 
              onChange={(e) => setModalidad(e.target.value)} 
            >
              <option value="todos">Todos</option>
              <option value="Spinning">Spinning</option>
              <option value="Surfcasting">Surfcasting</option>
              <option value="Mosca">Mosca</option>
            </select>
            <button 
              className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg transition-colors"
              onClick={() => { setModalidad("todos"); setBuscador(""); }}
            >
              Limpiar
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto space-y-8">
        {errorApi && (
          <div role="alert" className="bg-red-900/50 text-red-200 p-4 rounded-lg border border-red-800">
            <strong>Error:</strong> {errorApi}
          </div>
        )}

        <Formulario 
          pezEditando={pezEditando} 
          onCrear={handleCrear} 
          onEditar={handleEditar}
          onBorrar={handleBorrar} 
          onCancelar={() => setPezEditando(null)} 
        />

        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Capturas</h2>
          <div className="flex gap-2">
            <button 
              type="button" 
              className={`px-4 py-2 rounded-lg ${vista === 'tabla' ? 'bg-sky-600' : 'bg-slate-700'}`}
              onClick={() => setVista("tabla")}
            >
              Tabla
            </button>
            <button 
              type="button" 
              className={`px-4 py-2 rounded-lg ${vista === 'cards' ? 'bg-sky-600' : 'bg-slate-700'}`}
              onClick={() => setVista("cards")}
            >
              Cards
            </button>
          </div>
        </div>
        
        {cargando ? (
          <div role="status" className="flex justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-400"></div>
          </div>
        ) : filtradas.length === 0 ? (
          <p className="text-center text-slate-400 p-8">No se han encontrado resultados.</p>
        ) : vista === "tabla" ? (
          <Tabla 
            lista={filtradas}
            onSeleccionarEdicion={(id) => handleSeleccionarEditar(id)}
            onEliminar={(id) => handleBorrar(id)}
            onModal={(id) => setPezModal(listaPeces.find((p) => p.id === id) ?? null)}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtradas.map((p) => (
              <PezCard 
                key={p.id} 
                pez={p}
                onSeleccionarEdicion={(id) => handleSeleccionarEditar(id)}
                onEliminar={(id) => handleBorrar(id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}