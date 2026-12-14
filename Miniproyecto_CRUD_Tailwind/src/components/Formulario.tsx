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
    <form onSubmit={handleSubmit} className="bg-[#132A46] p-5 sm:p-6 rounded-xl border border-cyan-900/50 space-y-5" noValidate>
      <h2 className="text-lg font-semibold text-slate-100 pb-3 border-b border-cyan-900/50">
        {pezEditando ? `Editando: ${pezEditando.especie}` : "Registrar Nueva Captura"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Especie</label>
          <input type="text" value={especie} className="w-full bg-slate-900 border border-slate-600 text-slate-100 placeholder:text-slate-500 rounded-lg px-3.5 py-2.5 text-sm focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 focus:outline-none"
            onChange={(e) => setEspecie(e.target.value)}
            placeholder="Ej: Lucio" aria-describedby={errores.has("especie") ? "error-especie" : undefined} />
          {errores.get("especie") && <span id="error-especie" role="alert" className="text-red-500 text-xs mt-1 block"> {errores.get("especie")}</span>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Peso (kg)</label>
          <input type="number" value={pesoKg} className="w-full bg-slate-900 border border-slate-600 text-slate-100 placeholder:text-slate-500 rounded-lg px-3.5 py-2.5 text-sm focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 focus:outline-none"
            onChange={(e) => setPesoKg(e.target.value)}
            placeholder="Ej: 3.45" />
          {errores.get("pesoKg") && <span className="text-red-500 text-xs mt-1 block"> {errores.get("pesoKg")}</span>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Longitud (cm)</label>
          <input type="number" value={longitudCm} className="w-full bg-slate-900 border border-slate-600 text-slate-100 placeholder:text-slate-500 rounded-lg px-3.5 py-2.5 text-sm focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 focus:outline-none"
            onChange={(e) => setLongitudCm(e.target.value)}
            placeholder="Ej: 68" />
          {errores.get("longitudCm") && <span className="text-red-500 text-xs mt-1 block"> {errores.get("longitudCm")}</span>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Técnica</label>
          <select value={tecnica} className="w-full bg-slate-900 border border-slate-600 text-slate-100 rounded-lg px-3.5 py-2.5 text-sm focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 focus:outline-none" onChange={(e) => setTecnica(e.target.value as TecnicaValida)} >
            <option value="Spinning">Spinning</option>
            <option value="Mosca">Mosca</option>
            <option value="Surfcasting">Surfcasting</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Zona ID</label>
          <input type="text" value={zonaId} className="w-full bg-slate-900 border border-slate-600 text-slate-100 placeholder:text-slate-500 rounded-lg px-3.5 py-2.5 text-sm focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 focus:outline-none"
            onChange={(e) => setZonaId(e.target.value)}
            placeholder="Ej: zona-rio-ebro" />
          {errores.get("zonaId") && <span className="text-red-500 text-xs mt-1 block"> {errores.get("zonaId")}</span>}
        </div>

        <div className="sm:col-span-2 flex flex-wrap gap-6 items-center pt-2">
          <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-slate-200">
            <input type="checkbox" checked={esCapturaYSuelta} className="accent-sky-500 w-4 h-4" onChange={(e) => setEsCapturaYSuelta(e.target.checked)}/>
            Captura y Suelta
          </label>
          <div className="flex gap-4">
            <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-slate-200">
              <input type="radio" name="tipoAgua" value="Dulce" checked={tipoAgua === "Dulce"} className="accent-sky-500 w-4 h-4" onChange={() => setTipoAgua("Dulce")}/> Dulce
            </label>
            <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-slate-200">
              <input type="radio" name="tipoAgua" value="Salada" checked={tipoAgua === "Salada"} className="accent-sky-500 w-4 h-4" onChange={() => setTipoAgua("Salada")}/> Salada
            </label>
          </div>
        </div>

        <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Notas</label>
            <textarea value={notas} className="w-full bg-slate-900 border border-slate-600 text-slate-100 placeholder:text-slate-500 rounded-lg px-3.5 py-2.5 text-sm focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 focus:outline-none"
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Observaciones de la captura..." rows={3} />
        </div>
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end items-center gap-3 pt-4 border-t border-cyan-900/50">
        {pezEditando && (
          <button type="button" onClick={() => onBorrar(pezEditando.id)} className="w-full sm:w-auto px-4 py-2.5 rounded-lg font-medium text-sm inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white transition-colors">
            Eliminar
          </button>
        )}
        <div className="flex gap-3 w-full sm:w-auto">
            {pezEditando && (
                <button type="button" onClick={onCancelar} className="flex-1 sm:flex-none px-4 py-2.5 rounded-lg font-medium text-sm inline-flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-100 transition-colors">
                Cancelar
                </button>
            )}
            <button type="submit" className="flex-1 sm:flex-none px-4 py-2.5 rounded-lg font-medium text-sm inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-500 text-white transition-colors">
            {pezEditando ? "Guardar cambios" : "Registrar captura"}
            </button>
        </div>
      </div>
    </form>
  );
}