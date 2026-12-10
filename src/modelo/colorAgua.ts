export const COLORES_AGUA: Record<string, string> = {
  dulce: "#2b8203",  // verde claro (alto contraste con texto negro)
  salada: "#0026ff", // azul claro (alto contraste con texto negro)
};

export function colorDeAgua(tipoAgua: string): string {
  return COLORES_AGUA[tipoAgua.toLowerCase()] ?? "#e5e7eb";
}