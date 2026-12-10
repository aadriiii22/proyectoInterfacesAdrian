import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";
import type { Pez, NuevoPez, TecnicaValida, TipoAgua } from "../modelo/tipos";

interface FormularioProps {
  pezEditando: Pez | null;
  onCrear: (nuevoPez: NuevoPez) => void;
  onEditar: (id: string, datos: NuevoPez) => void;
  onBorrar: (id: string) => void;
  onCancelar: () => void;
}

export default function Formulario({  pezEditando,  onCrear, onEditar, onBorrar, onCancelar, }: FormularioProps) {
  const [especie, setEspecie] = useState("");
  const [pesoKg, setPesoKg] = useState("");
  const [longitudCm, setLongitudCm] = useState("");
  const [tecnica, setTecnica] = useState<TecnicaValida>("Spinning");
  const [esCapturaYSuelta, setEsCapturaYSuelta] = useState(false);
  const [tipoAgua, setTipoAgua] = useState<TipoAgua>("Dulce");
  const [notas, setNotas] = useState("");
  const [zonaId, setZonaId] = useState("");
  const [errores, seterrores] = useState(new Map());

  useEffect(() => {
    if (pezEditando) {
      setEspecie(pezEditando.especie);
      setPesoKg(String(pezEditando.pesoKg));
      setLongitudCm(String(pezEditando.longitudCm));
      setTecnica(pezEditando.tecnica);
      setEsCapturaYSuelta(pezEditando.esCapturaYSuelta);
      setTipoAgua(pezEditando.tipoAgua);
      setNotas(pezEditando.notas);
      setZonaId(pezEditando.zonaId);
    } else {
      limpiarCampos();
    }
    seterrores(new Map());
  }, [pezEditando]);

  function limpiarCampos() {
    setEspecie("");
    setPesoKg("");
    setLongitudCm("");
    setTecnica("Spinning");
    setEsCapturaYSuelta(false);
    setTipoAgua("Dulce");
    setNotas("");
    setZonaId("");
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const pesoNum = Number.parseFloat(pesoKg);
    const longitudNum = Number.parseFloat(longitudCm);

    const nuevosErrores = new Map<keyof NuevoPez, string>();

    if (!especie.trim()) {
      nuevosErrores.set("especie", "Debes escribir el nombre de la especie");
    }
    if (pesoKg === "" || Number.isNaN(pesoNum) || pesoNum <= 0) {
      nuevosErrores.set("pesoKg", "Introduce un peso mayor que 0");
    }
    if (longitudCm === "" || Number.isNaN(longitudNum) || longitudNum <= 0) {
      nuevosErrores.set("longitudCm", "Introduce una longitud mayor que 0");
    }
    if (!zonaId.trim()) {
      nuevosErrores.set("zonaId", "Debes indicar el ID de la zona");
    }

    if (nuevosErrores.size > 0) {
      seterrores(nuevosErrores);
      return; // Esto te saca del submit, ya que ha dado error (ni crea ni edita)
    }
    seterrores(new Map());

    const datos: NuevoPez = {
      especie: especie.trim(),
      pesoKg: pesoNum,
      longitudCm: longitudNum,
      tecnica: tecnica,
      esCapturaYSuelta: esCapturaYSuelta,
      tipoAgua: tipoAgua,
      notas: notas.trim(),
      zonaId: zonaId.trim(),
    };

    if (pezEditando) {
      onEditar(pezEditando.id, datos);
    } else {
      onCrear(datos);
      limpiarCampos();
    }
  } 
  return (
    <form onSubmit={handleSubmit}>
      <h2>{pezEditando ? `Editando: ${pezEditando.especie}` : "Registrar Nuevo Pez"}</h2>

      <div>
          Especie: 
          <input type="text" value={especie}
            onChange={(e) => setEspecie(e.target.value)}
            placeholder="Ej: Lucio" />
          {errores.get("especie") && <span style={{ color: "red" }}> {errores.get("especie")}</span>}
      </div>

      <div>
          Peso (kg):
          <input type="number" value={pesoKg}
            onChange={(e) => setPesoKg(e.target.value)}
            placeholder="Ej: 3.45"
          />
          {errores.get("pesoKg") && <span style={{ color: "red" }}> {errores.get("pesoKg")}</span>}
      </div>

      <div>
          Longitud (cm):
          <input type="number" value={longitudCm}
            onChange={(e) => setLongitudCm(e.target.value)}
            placeholder="Ej: 68"
          />
          {errores.get("longitudCm") && <span style={{ color: "red" }}> {errores.get("longitudCm")}</span>}
      </div>

      <div>
          Técnica:
          <select value={tecnica} onChange={(e) => setTecnica(e.target.value as TecnicaValida)} >
            <option value="Spinning">Spinning</option>
            <option value="Mosca">Mosca</option>
            <option value="Surfcasting">Surfcasting</option>
          </select>
      </div>

      <div>
          <input type="checkbox" checked={esCapturaYSuelta}
            onChange={(e) => setEsCapturaYSuelta(e.target.checked)}/>
          Captura y Suelta
      </div>

      <div>
          Zona ID:
          <input type="text" value={zonaId}
            onChange={(e) => setZonaId(e.target.value)}
            placeholder="Ej: zona-rio-ebro" 
          />
          {errores.get("zonaId") && <span style={{ color: "red" }}> {errores.get("zonaId")}</span>}
      </div>
      <div>
          Tipo de agua:
          <input type="radio" name="tipoAgua" value="Dulce" 
              checked={tipoAgua === "Dulce"} 
              onChange={() => setTipoAgua("Dulce")}/> Dulce
          <input type="radio" name="tipoAgua" value="Salada"
              checked={tipoAgua === "Salada"}
              onChange={() => setTipoAgua("Salada")}/> Salada
        </div>

      <div>
            Notas:
            <textarea value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Observaciones de la captura..." />
        </div>
    <br/>
      <div>
        <button type="submit" >
          {pezEditando ? "Guardar" : "Crear"}
        </button>

        {pezEditando && (
          <>
            <button type="button" onClick={onCancelar}>
              Cancelar
            </button>
            <button type="button" onClick={() => onBorrar(pezEditando.id)}>
              🗑️ Borrar
            </button>
            
          </>
        )}
      </div>
    </form>
  );
}