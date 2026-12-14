# Reglas de Usabilidad y Diseño UI — Aplicación de Pesca (Tailwind CSS)

## Rol y Objetivo del Agente

Actúa como un especialista en Desarrollo de Interfaces (UI/UX) y experto en **Tailwind CSS**. Tu misión es refactorizar y estilizar los componentes de esta aplicación temática de **pesca** (`App.tsx`, `Formulario.tsx`, `Tabla.tsx`, `Fila.tsx`, `PezCard.tsx`, `Modal.tsx`, `Reloj.tsx`, `Toast.tsx`), eliminando cualquier aspecto "crudo" y aplicando estrictamente las siguientes reglas de usabilidad, heurísticas de Nielsen, diseño responsive y pautas de diseño.

## 1. Reglas Técnicas y de Estilo (Tailwind CSS)

* **R1 (Arquitectura Estricta de Tailwind CSS v4 — Regla Prioritaria):** RECHAZA cualquier estilo en línea (`style={{...}}`), objetos `CSSProperties` en los archivos `.tsx` y reglas visuales heredadas o archivos CSS externos adicionales. IMPÓN exclusivamente clases atómicas de utilidad de Tailwind CSS v4 configurado con `@tailwindcss/vite` en `vite.config.ts` y `@import "tailwindcss";` en el archivo CSS principal. Verifica primero si ya está configurado antes de modificar `vite.config.ts`.

* **R2 (Diseño 100% Responsive, Layout Moderno y Espaciado Estricto):**

  * **Enfoque Mobile-First:** La interfaz debe ser completamente adaptable a cualquier resolución (móvil, tablet y escritorio) utilizando los breakpoints de Tailwind (`sm:`, `md:`, `lg:`, `xl:`). Ningún elemento debe desbordar el ancho de la pantalla ni generar scroll horizontal global en la página.

  * **Flexbox y Grid Adaptativos:** Estructura la interfaz mediante **Flexbox** y **CSS Grid** responsivos (ej. `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` para las tarjetas `PezCard.tsx`, o apilado vertical en móvil `flex-col md:flex-row`).

  * **Espaciado Estricto:** Mantén una escala consistente de espaciado (ej. `p-4 md:p-6`, `gap-4 md:gap-6`) y espacio negativo (márgenes limpios respecto a los bordes de la ventana, nunca pegues controles a los bordes).

* **R3 (Paleta de Color Temática - Pesca y Mar):** Basada en la psicología del color (azul para confianza, serenidad y entorno marino; tonos complementarios cálidos tipo coral/ámbar para acentos de acción como señuelos o boyas) y garantizando un alto ratio de contraste para máxima legibilidad:

  * **Fondo Principal (Mar Profundo):** `#0B192C` (`bg-[#0B192C]` o `bg-slate-950`)

  * **Superficies, Tarjetas y Modales (`PezCard`, `Modal`, `Tabla`, `Formulario`):** `#132A46` (`bg-[#132A46]` con bordes sutiles `border-cyan-900/50`)

  * **Fondo de Campos de Entrada (`input`, `select`, `textarea`):** `#0F172A` (`bg-slate-900` con borde visible `border-slate-600`) para diferenciar claramente las zonas editables respecto a la tarjeta `#132A46`.

  * **Texto Principal (Espuma / Alta Legibilidad):** `#F1F5F9` (`text-slate-100`) y **Texto Secundario / Etiquetas:** `#CBD5E1` (`text-slate-300`) / `#94A3B8` (`text-slate-400`).

  * **Color Primario de Acción (Azul Océano / Turquesa):** `#0284C7` (`bg-sky-600`, hover `hover:bg-sky-500`)

  * **Color de Acento Complementario (Boya / Coral / Señuelo):** `#F97316` (`bg-orange-500`, hover `hover:bg-orange-400`) para llamadas a la acción destacadas o indicadores clave.

  * **Estados Semánticos (Feedback):** Éxito/Captura válida `#10B981` (`emerald-500`), Advertencia `#F59E0B` (`amber-500`), Error/Peligro `#EF4444` (`red-500`).

* **R4 (Consistencia Semántica en Botones y Acciones):** RECHAZA asignar el mismo color a acciones opuestas como editar y eliminar. Mapea las variantes de botones de forma estricta según su intención en toda la app (`App.tsx`, `Formulario.tsx`, `Tabla.tsx`, `PezCard.tsx`, `Modal.tsx`): acción principal (`Guardar`, `Nueva captura`) en azul océano (`bg-sky-600 hover:bg-sky-500 text-white`), acción secundaria (`Cancelar`) en tono neutro (`bg-slate-700 hover:bg-slate-600 text-slate-100`), acción de edición (`Editar`) en ámbar/naranja señuelo (`bg-amber-600 hover:bg-amber-500 text-white`) y acción destructiva (`Eliminar`, `Borrar`) siempre en rojo (`bg-red-600 hover:bg-red-500 text-white`). Todos los botones deben tener relleno interno real (`px-4 py-2.5 rounded-lg font-medium`).

## 2. Tipografía y Redacción (Pautas de Diseño)

* **R5 (Fuentes Sans-Serif y Números Tabulares):** Utiliza exclusivamente fuentes de palo seco (`font-sans`). Evita fuentes con serifas (`font-serif`) y el abuso de cursivas (`italic`), ya que dificultan la lectura en pantalla. Aplica obligatoriamente `tabular-nums` en los valores numéricos de `Tabla.tsx`, `PezCard.tsx` y `Reloj.tsx` para que pesos (kg), longitudes (cm) y segundos mantengan un ancho fijo y no salten ni se desalineen.

* **R6 (Jerarquía y Contraste):** Limita el número de variantes tipográficas. Usa negritas (`font-semibold`, `font-bold`) con moderación solo para encabezados y etiquetas clave. Asegura siempre texto claro sobre fondo oscuro o viceversa.

* **R7 (Lenguaje Positivo y Claro):**

  * Inicia siempre en mayúscula las etiquetas, títulos y frases (ej. *"Nombre de la especie"*).

  * Usa lenguaje afirmativo, directo y sin jerga técnica.

  * En mensajes de confirmación o error (`Modal`, `Toast`), evita tonos alarmistas; indica claramente qué ocurrirá y ofrece solución (ej. *"¿Seguro que deseas descartar los cambios? Los datos no guardados se perderán"*).

## 3. Composición, Layout y Jerarquía Visual

* **R8 (Orden de Importancia - Lectura en Z/F):** Coloca los elementos más importantes arriba a la izquierda y los menos significativos abajo a la derecha. En `Formulario.tsx`, ordena los campos de mayor a menor relevancia.

* **R9 (Proximidad y Agrupación):** Mantén cada `<label>` visualmente asociada a su `<input>` o control, pero **NUNCA pegada sin espacio** (`gap-1.5` en vertical o `gap-3` en horizontal). Separa los distintos grupos de datos mediante espaciado generoso (`space-y-4` o `gap-5`) y encabezados claros en negrita (evita recargar con líneas o marcos innecesarios).

* **R10 (Alineación Vertical y Estilo Obligatorio de Campos en `Formulario.tsx`):**

  * **Estilizado explícito de controles (Prohibido dejar inputs "crudos" o transparentes):** Todo `<input>`, `<select>` y `<textarea>` debe llevar obligatoriamente fondo diferenciado (`bg-slate-900`), borde visible (`border border-slate-600`), texto claro (`text-slate-100 placeholder:text-slate-500`), esquinas redondeadas (`rounded-lg`), relleno cómodo (`px-3.5 py-2.5`) y foco claro (`focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 focus:outline-none`). Elimina cualquier apariencia nativa sin estilo (`appearance-none` en selects acompañado de flecha personalizada o estilo limpio).

  * **Disposición y Agrupación en Grid (Misma línea y espacios):** Estructura el formulario dentro de un contenedor tarjeta (`bg-[#132A46] p-5 sm:p-6 rounded-xl border border-cyan-900/50 space-y-5`). Agrupa campos cortos relacionados en una misma fila mediante CSS Grid (`grid grid-cols-1 sm:grid-cols-2 gap-4`, por ejemplo: *Peso (kg)* y *Longitud (cm)* juntos en una fila; *Técnica* y *Zona ID* en otra), mientras que campos amplios como *Especie* o *Notas* ocupan el ancho completo (`sm:col-span-2`).

  * **Alineación y Separación Label-Control:** En cada campo, coloca el `<label>` arriba alineado a la izquierda (`block text-sm font-medium text-slate-300 mb-1.5`) con el control a ancho completo (`w-full`) debajo, **o bien** en fila horizontal (`flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4`) con ancho fijo de etiqueta (`sm:w-36 sm:text-right shrink-0`) y el input ocupando el resto (`flex-1 w-full`), evitando que el texto del usuario choque nunca contra el `<label>`.

  * **Checkboxes y Radio Buttons:** Envuelve cada opción en un `<label className="inline-flex items-center gap-2.5 cursor-pointer text-slate-200">` con `accent-sky-500 w-4 h-4` y separa opciones de radio en horizontal con `flex flex-wrap items-center gap-6` para que nunca se peguen entre sí.

* **R11 (Consistencia Interna y Global):** Todos los componentes deben compartir el mismo radio de borde (`rounded-xl` para contenedores/tarjetas, `rounded-lg` para botones e inputs), alturas uniformes en controles (`min-h-[42px]`) y la misma posición para acciones recurrentes.

* **R12 (Ubicación y Separación de Botones de Acción):** En `Formulario.tsx` y `Modal.tsx`, agrupa los botones de acción generales en la **zona inferior derecha** dentro de una barra separada (`flex flex-col-reverse sm:flex-row sm:justify-end items-center gap-3 pt-4 border-t border-cyan-900/50`). **NUNCA dejes botones pegados sin margen ni sin fondo**: cada botón (`Guardar`, `Cancelar`, `Borrar`) debe ser un elemento `<button>` estilizado con `px-4 py-2.5 rounded-lg font-medium transition-colors` y separado del siguiente por `gap-3`. En móvil pueden ocupar todo el ancho (`w-full sm:w-auto`).

## 4. Reglas Específicas por Componente y Heurísticas de Nielsen

* **R13 (Visibilidad del Estado del Sistema, Carga y Estado Vacío — `Toast.tsx`, `Reloj.tsx`, `Tabla.tsx`, `PezCard.tsx`):**

  * El usuario debe saber siempre qué ocurre. Estiliza `Toast.tsx` como una notificación flotante clara y adaptada a móvil (`bottom-4 right-4 left-4 sm:left-auto`), con iconos intuitivos y colores semánticos según el resultado de la acción.

  * Estiliza `Reloj.tsx` como un widget integrado en la cabecera o barra superior para contextualizar la jornada de pesca sin distraer del contenido principal.

  * **Estados de Carga y Vacío:** Muestra un spinner animado (`animate-spin`) con `role="status"` y `aria-live="polite"` durante cargas asíncronas, bloquea el botón de guardado con `aria-busy` mientras se envía el formulario, y presenta un estado vacío claro y orientativo cuando no existan capturas registradas o ningún resultado coincida con el filtro.

* **R14 (Tablas Responsivas con Scroll Horizontal — `Tabla.tsx` y `Fila.tsx`):**

  * **Contenedor con Scroll Horizontal:** Envuelve siempre el elemento `<table>` dentro de un contenedor `div` con `w-full overflow-x-auto rounded-xl border border-cyan-900/50`. De este modo, en dispositivos móviles o pantallas estrechas, el usuario podrá desplazarse horizontalmente por las columnas de la tabla sin romper el diseño general de la página.

  * **Integridad de Celdas:** Aplica `whitespace-nowrap` en las celdas (`th` y `td`) o un ancho mínimo (`min-w-[600px]` en la tabla) para evitar que los textos y datos numéricos se aplasten o partan de forma ilegible en móvil.

  * **Escaneo Visual:** Facilita la lectura rápida mediante cabeceras diferenciadas (`uppercase text-xs tracking-wider`), relleno cómodo (`px-4 py-3`), alineación adecuada (textos a la izquierda, números/pesos/medidas a la derecha con `tabular-nums`) y resaltado sutil al pasar el ratón (`hover:bg-sky-950/50`).

* **R15 (Tarjetas Responsivas con Anclaje Inferior — `PezCard.tsx`):**

  * Aplica diseño minimalista (Heurística 8). Muestra la información esencial de cada captura/especie con jerarquía clara (título destacado, datos secundarios ordenados con `tabular-nums`, imagen bien encuadrada con `object-cover w-full h-48` y estados `hover` suaves).

  * **Altura Uniforme y Pie Fijo:** Estructura cada tarjeta con `flex flex-col justify-between h-full` y sitúa su barra de acciones (`Editar`, `Eliminar`) en un pie con `mt-auto pt-4 border-t border-cyan-900/50` para garantizar que todas las tarjetas de una misma fila alineen sus botones en la base, independientemente de la longitud de su contenido.

* **R16 (Ventanas Modales Accesibles y Atajos de Teclado — `Modal.tsx`):**

  * Debe actuar como ventana emergente modal real y adaptable a móvil: fondo oscurecido con desenfoque (`fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm p-4`), centrado perfecto, ancho responsivo (`w-full max-w-lg max-h-[90vh] overflow-y-auto`), título contextual claro (*"Nueva captura"*, *"Editar especie"*), botón de cierre visible en la esquina superior derecha y botón explícito de `"Cancelar"` para garantizar el control y libertad del usuario (Heurística 2).

  * **Semántica ARIA y Teclado:** Incluye siempre los atributos `role="dialog"` y `aria-modal="true"` en el contenedor del modal, permite cerrarlo pulsando la tecla `Escape` y enviar el formulario interior pulsando `Enter` (excepto cuando el foco esté dentro de un `<textarea>`).

* **R17 (Prevención y Recuperación Clara de Errores — `Formulario.tsx` y `Modal.tsx`):**

  * Incluye `placeholder` orientativos con ejemplos reales de pesca, estados de foco muy visibles (`focus:ring-2 focus:ring-sky-400 focus:outline-none`) y `title` / tooltips en botones de acción o iconos para que el usuario no tenga que memorizar funciones.

  * **Validación Controlada y Confirmación de Borrado:** Configura `<form noValidate>` en `Formulario.tsx` para controlar los mensajes de validación; marca los campos inválidos con borde rojo (`border-red-500`), `role="alert"` y `aria-describedby` enlazado al aviso de error. Muestra errores generales en un banner con `role="alert"` y solicita siempre confirmación explícita mediante `Modal.tsx` antes de eliminar una captura o especie.

* **R18 (Accesibilidad y Navegación por Teclado / Táctil):**

  * Asegura contraste suficiente en todos los estados (`disabled`, `hover`, `focus`).

  * Asegura áreas táctiles cómodas en móvil (mínimo `min-h-[44px]` en botones e inputs).

  * Mantén un orden lógico de tabulación (`tabIndex` natural según el flujo visual) y añade atributos `aria-label` en botones que solo contengan iconos (como cerrar modal o eliminar fila).