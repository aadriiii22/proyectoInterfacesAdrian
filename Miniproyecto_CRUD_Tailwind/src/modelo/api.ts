import type { Pez, NuevoPez } from "./tipos.ts"

const URL_PECES = "http://localhost:3000/peces";

async function peticion<T>(url: string, opciones?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opciones,
  });
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  listar: (signal?: AbortSignal) => peticion<Pez[]>(URL_PECES, { signal }),

  crear: (datos: NuevoPez) =>
    peticion<Pez>(URL_PECES, {
      method: "POST",
      body: JSON.stringify(datos),
    }),

  actualizar: (id: string, datos: NuevoPez) =>
    peticion<Pez>(`${URL_PECES}/${id}`, {
      method: "PUT",
      body: JSON.stringify({ ...datos, id }),
    }),

  eliminar: (id: string) =>
    peticion<unknown>(`${URL_PECES}/${id}`, { method: "DELETE" }),
};