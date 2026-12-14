import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type Tamano = "sm" | "md" | "lg";

interface ModalProps {
  abierto: boolean;
  titulo: string;
  onCerrar: () => void;
  children: ReactNode;
  tamano?: Tamano;
}

export default function Modal({ abierto, titulo, onCerrar, children, tamano = "md" }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!abierto) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflowAnterior; };
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return;
    function teclaEsc(e: KeyboardEvent) { if (e.key === "Escape") onCerrar(); }
    window.addEventListener("keydown", teclaEsc);
    return () => window.removeEventListener("keydown", teclaEsc);
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  const anchoClase = { sm: "max-w-xs", md: "max-w-md", lg: "max-w-2xl" }[tamano];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div
        ref={overlayRef}
        onClick={(e) => { if (e.target === overlayRef.current) onCerrar(); }}
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
      />
      <div className={`relative bg-[#132A46] border border-cyan-900/50 p-6 rounded-xl w-full ${anchoClase} max-h-[90vh] overflow-y-auto shadow-2xl`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">{titulo}</h2>
          <button type="button" onClick={onCerrar} className="text-slate-400 hover:text-white transition-colors" aria-label="Cerrar">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}