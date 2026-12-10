import type { Pez } from "../modelo/tipos";
import { colorDeAgua } from "../modelo/colorAgua";

type FilaProps = { pez: Pez; indice: number };

export default function Fila({ pez, indice }: FilaProps) {
  return (
    <>
      <td style={{ textAlign: "center" }}>{indice + 1}</td>
      <td style={{ textAlign: "center" }}>{pez.especie}</td>
      <td style={{ textAlign: "center" }}>{pez.pesoKg}kg</td>
      <td style={{ textAlign: "center" }}>{pez.longitudCm}cm</td>
      <td style={{ textAlign: "center" }}>{pez.tecnica}</td>
      <td style={{ textAlign: "center" }}>{pez.esCapturaYSuelta ? "✅" : "❌"}</td>
      <td style={{ color: colorDeAgua(pez.tipoAgua), }} > {pez.tipoAgua} </td>
      <td style={{ textAlign: "center" }}>{pez.zonaId}</td>
      <td style={{ textAlign: "center" }}>{pez.notas}</td>
    </>
  );
}