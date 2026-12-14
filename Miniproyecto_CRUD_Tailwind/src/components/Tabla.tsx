import type { Pez } from "../modelo/tipos";

interface TablaProps {lista:Pez[], onSeleccionarEdicion:(id:string)=>void, onEliminar:(id:string)=>void, onModal:(id:string)=>void}


export default function Tabla({ lista, onSeleccionarEdicion, onEliminar, onModal }: TablaProps) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-cyan-900/50 bg-[#132A46]">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-sky-950/30 text-sky-300 uppercase text-xs tracking-wider">
            <th className="px-4 py-3 whitespace-nowrap">Especie</th>
            <th className="px-4 py-3 text-right whitespace-nowrap">Peso (kg)</th>
            <th className="px-4 py-3 text-right whitespace-nowrap">Longitud (cm)</th>
            <th className="px-4 py-3 whitespace-nowrap">Técnica</th>
            <th className="px-4 py-3 whitespace-nowrap">Agua</th>
            <th className="px-4 py-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-cyan-900/30">
          {lista.map((p) => (
            <tr key={p.id} className="hover:bg-sky-950/20 transition-colors">
              <td className="px-4 py-3 font-medium">{p.especie}</td>
              <td className="px-4 py-3 text-right tabular-nums">{p.pesoKg}</td>
              <td className="px-4 py-3 text-right tabular-nums">{p.longitudCm}</td>
              <td className="px-4 py-3">{p.tecnica}</td>
              <td className="px-4 py-3">{p.tipoAgua}</td>
              <td className="px-4 py-3 flex gap-2 justify-center">
                <button className="px-2 py-1 bg-amber-600 hover:bg-amber-500 rounded text-xs transition-colors" onClick={() => onSeleccionarEdicion(p.id)}>Editar</button>
                <button className="px-2 py-1 bg-red-600 hover:bg-red-500 rounded text-xs transition-colors" onClick={() => onEliminar(p.id)}>Eliminar</button>
                <button className="px-2 py-1 bg-sky-600 hover:bg-sky-500 rounded text-xs transition-colors" onClick={() => onModal(p.id)}>Detalle</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}