export interface Pez {
  id: string;
  especie: string;           
  pesoKg: number;            
  longitudCm: number;        
  tecnica: TecnicaValida;    
  tipoAgua: TipoAgua;       
  esCapturaYSuelta: boolean; 
  zonaId: string;            
  notas: string;             
}

export type TecnicaValida = "Spinning" | "Mosca" | "Surfcasting";
export type TipoAgua = "Dulce" | "Salada";

export type NuevoPez = Omit<Pez, "id">;

function esTecnicaValida(tecnica: unknown): tecnica is TecnicaValida {
  return (
    tecnica === "Spinning" ||
    tecnica === "Mosca" ||
    tecnica === "Surfcasting"
  );
}

export function esPez(bruto: unknown): bruto is Pez {
  if (typeof bruto !== "object" || bruto === null) return false

  const pez = bruto as Record<string, unknown>;

  return (
    typeof pez.id === "string" &&
    typeof pez.especie === "string" &&
    typeof pez.pesoKg === "number" &&
    pez.pesoKg > 0 &&
    typeof pez.longitudCm === "number" &&
    pez.longitudCm > 0 &&
    esTecnicaValida(pez.tecnica) &&
    typeof pez.esCapturaYSuelta === "boolean" &&
    typeof pez.licenciaEspecial === "boolean" &&
    typeof pez.zonaId === "string"
  );
}
