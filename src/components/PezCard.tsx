import type { Pez } from "../modelo/tipos";
import { colorDeAgua } from "../modelo/colorAgua";

interface PezCardProps {
  pez: Pez;
  onSeleccionarEdicion: (id: string) => void;
  onEliminar: (id: string) => void;
}

export default function PezCard({ pez, onSeleccionarEdicion, onEliminar }: PezCardProps) {
  return (
    
    <article>
      <hr/>
      <h3>{pez.especie} </h3>
      <p><strong>ID -</strong> {pez.id}</p>
      <p><strong>Peso:</strong> {pez.pesoKg} kg | <strong>Longitud:</strong> {pez.longitudCm} cm</p>
      <p>
        <strong>Técnica:</strong> {pez.tecnica} — 
          <strong>Tipo agua:</strong>

        <span style={{ color: colorDeAgua(pez.tipoAgua)}}>
          {pez.tipoAgua}
        </span>
      </p>
      <p><strong>Captura y suelta:</strong> {pez.esCapturaYSuelta ? "✅" : "❌"}</p>
      <p><strong>Zona:</strong> {pez.zonaId}</p>
      {pez.notas && <p><strong>Notas:</strong> {pez.notas}</p>}

      <div>
        <button type="button" onClick={() => onSeleccionarEdicion(pez.id)}>
          Editar
        </button>
        <button type="button" onClick={() => onEliminar(pez.id)}>
          Eliminar
        </button>
      </div>
    </article>
  );
}