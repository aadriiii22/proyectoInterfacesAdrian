import type { Pez } from "../modelo/tipos";
import Fila from "./Fila";

interface TablaProps {lista:Pez[], onSeleccionarEdicion:(id:string)=>void, onEliminar:(id:string)=>void, onModal:(id:string)=>void}


export default function Tabla({lista, onSeleccionarEdicion, onEliminar, onModal}:TablaProps){
return (
      <table>
        <thead>
          <tr>
            <th>Lista</th>
            <th>Especie</th>
            <th>Peso</th>
            <th>Longitud</th>
            <th>Técnica usada</th>
            <th>¿Captura y Suelta?</th>
            <th>Tipo de Agua</th>
            <th>Zona Registrada</th>
            <th>Notas</th>
          </tr>
        </thead>
        <tbody>
          {lista.map((p,indice) => 
          <tr key={p.id}>
            <Fila indice={indice} pez={p} />
             <button onClick={() => onSeleccionarEdicion(p.id)}>Editar</button>
            <button onClick={() => onEliminar(p.id)}>Eliminar</button>
            <button onClick={() => onModal(p.id)}>Abrir Modal</button>
            </tr>)}
        </tbody>
      </table>

        )
}