import type { Pez } from "../modelo/tipos";
import { colorDeAgua } from "../modelo/colorAgua";

interface PezCardProps {
  pez: Pez;
  onSeleccionarEdicion: (id: string) => void;
  onEliminar: (id: string) => void;
}

export default function PezCard({ pez, onSeleccionarEdicion, onEliminar }: PezCardProps) {
  return (
    <article className="bg-[#132A46] border border-cyan-900/50 p-5 rounded-xl flex flex-col justify-between h-full shadow-lg">
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-sky-400">{pez.especie}</h3>
        <div className="text-sm text-slate-300 space-y-1">
          <p><strong>Peso:</strong> <span className="tabular-nums">{pez.pesoKg}</span> kg</p>
          <p><strong>Longitud:</strong> <span className="tabular-nums">{pez.longitudCm}</span> cm</p>
          <p><strong>Técnica:</strong> {pez.tecnica}</p>
          <p><strong>Agua:</strong> <span style={{ color: colorDeAgua(pez.tipoAgua) }}>{pez.tipoAgua}</span></p>
        </div>
      </div>
      
      <footer className="mt-6 pt-4 border-t border-cyan-900/50 flex gap-3">
        <button className="flex-1 px-3 py-2 bg-amber-600 hover:bg-amber-500 rounded-lg text-sm font-semibold transition-colors" onClick={() => onSeleccionarEdicion(pez.id)}>Editar</button>
        <button className="flex-1 px-3 py-2 bg-red-600 hover:bg-red-500 rounded-lg text-sm font-semibold transition-colors" onClick={() => onEliminar(pez.id)}>Eliminar</button>
      </footer>
    </article>
  );
}