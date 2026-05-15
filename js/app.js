/* ─── js/pricing.js ───────────────────────────────────────── */
(function () {
// JadeMind — Líneas de servicio y precios (COP)
// Cada línea tiene:
//   formacion : costo inicial de formación/setup (una vez)
//   vu        : valor unitario regular
//   vuPaquete : valor unitario cuando se compra dentro de un paquete (3+ líneas activas)
//   tipo      : 'mensual'  → vu * cantidad cobrado cada mes
//               'mensual-fijo' → vu fijo cada mes (no depende de cantidad)
//               'unico'    → vu * cantidad cobrado una sola vez
//   unidad    : etiqueta de la cantidad ('campaña', 'unidad', etc.)

window.JADEMIND_SERVICIOS = [{
  id: 'multimedia',
  nombre: 'Generación multimedia',
  sub: 'Campañas Meta ADS',
  descripcion: 'Creamos todo el contenido multimedia que tu campaña necesita para destacar en Meta ADS: copies persuasivos, piezas gráficas con identidad de marca, videos verticales para Reels y Stories, y suficientes variantes para que el algoritmo encuentre la ganadora.',
  descripcionLarga: 'El contenido es lo que define si una campaña vende o se quema el presupuesto. Aquí entregamos paquetes de creatividades pensados desde el embudo — hook, problema, solución, prueba y CTA— con varias versiones para testear visual, copy y ángulo. Iteramos cada mes según los resultados que arroja el pixel.',
  paraQuien: 'Marcas que ya pautan en Meta y quieren dejar de improvisar contenido cada semana.',
  grupo: 'Meta ADS',
  formacion: 100000,
  vu: 30000,
  vuPaquete: 10000,
  tipo: 'mensual',
  unidad: 'campaña',
  cantidadDefault: 3,
  entregables: ['3–5 copies y headlines por campaña', 'Piezas estáticas en formatos 1:1, 4:5 y 9:16', 'Video corto vertical de 15–30s', 'Variantes A/B para optimizar', 'Manual de marca aplicado']
}, {
  id: 'creacion',
  nombre: 'Creación de campañas',
  sub: 'Meta ADS',
  descripcion: 'Parametrizamos por completo cada campaña en Meta ADS: definimos objetivos, públicos, presupuesto, segmentación por intereses y comportamientos, configuramos el pixel y los eventos de conversión para medir en serio.',
  descripcionLarga: 'No basta con "darle a promover publicación". Aquí estructuramos campañas como sistemas: campaña > conjunto de anuncios > anuncios, con públicos fríos, tibios y calientes, lookalikes basados en tu mejor audiencia y exclusiones para no quemar presupuesto en quien ya te conoce.',
  paraQuien: 'Negocios que quieren campañas bien estructuradas desde el primer día — sin perder dinero aprendiendo a tropezones.',
  grupo: 'Meta ADS',
  formacion: 200000,
  vu: 50000,
  vuPaquete: 30000,
  tipo: 'mensual',
  unidad: 'campaña',
  cantidadDefault: 3,
  entregables: ['Definición de objetivo y KPI', 'Públicos fríos, tibios y lookalikes', 'Estructura de conjuntos y anuncios', 'Setup de pixel y CAPI', 'Eventos de conversión personalizados']
}, {
  id: 'administracion',
  nombre: 'Administración de campaña',
  sub: 'Meta ADS',
  descripcion: 'Seguimiento diario, optimización de pujas, ajustes de creatividades, escalado de anuncios ganadores y apagado de los que no rinden. Más reportería clara sobre lo que está funcionando.',
  descripcionLarga: 'Una campaña viva necesita ojos encima cada día. Revisamos métricas clave (CPM, CTR, CPA, ROAS), pausamos lo que se quema, escalamos lo que rinde y rotamos creatividades antes de que se desgasten. Cada semana envías un reporte limpio con qué pasó y qué sigue.',
  paraQuien: 'Marcas con campañas activas que ya no tienen tiempo de entrar al administrador cada día.',
  grupo: 'Meta ADS',
  formacion: 50000,
  vu: 40000,
  vuPaquete: 20000,
  tipo: 'mensual',
  unidad: 'campaña',
  cantidadDefault: 3,
  entregables: ['Monitoreo diario de métricas', 'Optimización de pujas y presupuesto', 'Rotación de creatividades', 'Escalado de anuncios ganadores', 'Reporte semanal de resultados']
}, {
  id: 'landing',
  nombre: 'Landing page',
  sub: 'Conversión',
  descripcion: 'Diseñamos una landing pensada para convertir: copy persuasivo, secciones ordenadas por el embudo de decisión, formulario optimizado y carga rápida desde el celular. Una sola implementación y queda tuya.',
  descripcionLarga: 'Una página web que vende es muy distinta a una página web bonita. Aplicamos principios de copywriting de respuesta directa, jerarquía visual probada y elementos de prueba social. Conectamos el formulario a tu correo, CRM o WhatsApp y la dejamos publicada en tu dominio.',
  paraQuien: 'Marcas que pautan y envían tráfico a su Instagram, una página genérica o, peor, a un número de WhatsApp sin contexto.',
  grupo: 'Web',
  formacion: 1000000,
  vu: 600000,
  vuPaquete: 550000,
  tipo: 'unico',
  unidad: 'landing',
  cantidadDefault: 1,
  entregables: ['Diseño UI a medida (desktop + móvil)', 'Copy de conversión por sección', 'Formulario integrado a tu correo o CRM', 'Setup en dominio propio + SSL', 'Pixel de Meta y eventos listos']
}, {
  id: 'agente',
  nombre: 'Agente JadeMind',
  sub: 'Asesor comercial virtual',
  descripcion: 'Implementamos un asesor comercial virtual entrenado con tu marca, tu catálogo y tu forma de vender. Atiende, califica, responde objeciones y cierra la conversación 24/7 en WhatsApp.',
  descripcionLarga: 'El agente sabe quién eres, qué vendes, en cuánto y qué promesas puede hacer. Entrenamos sus flujos de venta, preparamos respuestas para las objeciones típicas y dejamos un puente para que cuando una conversación requiera humano, te llegue lista con todo el contexto.',
  paraQuien: 'Negocios que pierden ventas porque nadie responde a tiempo — o que ya pagan a alguien por copiar y pegar respuestas.',
  grupo: 'IA',
  formacion: 1500000,
  vu: 500000,
  vuPaquete: 500000,
  tipo: 'unico',
  unidad: 'agente',
  cantidadDefault: 1,
  entregables: ['Entrenamiento con tu marca y catálogo', 'Flujos de calificación y venta', 'Conexión a WhatsApp Business', 'Manejo de objeciones frecuentes', 'Handoff inteligente a humano']
}, {
  id: 'admin-agente',
  nombre: 'Administración Modelo Agente',
  sub: 'JadeMind',
  descripcion: 'Cubrimos los costos mensuales del modelo de IA, ajustamos los prompts cuando cambian tus precios o productos, monitoreamos las conversaciones y emitimos un reporte mensual con lo que está pasando.',
  descripcionLarga: 'Un agente sin mantenimiento se vuelve obsoleto en semanas. Aquí pagas un fijo mensual que incluye los tokens del modelo, monitoreo de conversaciones, actualizaciones de catálogo y precios, y un reporte donde te mostramos qué preguntan tus clientes, en qué fallamos y qué mejoramos.',
  paraQuien: 'Clientes que ya implementaron el Agente y quieren que siga funcionando bien sin tener que ocuparse.',
  grupo: 'IA',
  formacion: 50000,
  vu: 180000,
  vuPaquete: 180000,
  tipo: 'mensual-fijo',
  unidad: 'mes',
  cantidadDefault: 1,
  entregables: ['Tokens del modelo incluidos', 'Monitoreo de conversaciones', 'Ajuste mensual de prompts', 'Actualización de catálogo y precios', 'Reporte mensual con aprendizajes']
}, {
  id: 'pedidos',
  nombre: 'Automatización pedidos',
  sub: 'Logística',
  descripcion: 'Conectamos tu flujo de ventas con Effi, Dropi o directamente con tu transportadora preferida. Cada pedido confirmado se carga automáticamente, sin pasar por hojas de cálculo ni copiar direcciones a mano.',
  descripcionLarga: 'La operación manual te limita a cuántos pedidos puedes despachar al día. Aquí dejamos el flujo: venta confirmada → pedido cargado en la plataforma logística → cliente notificado con su guía. Te dejamos un manual operativo para que tu equipo pueda continuar sin depender de nosotros.',
  paraQuien: 'Tiendas que ya manejan volumen y están perdiendo horas humanas digitando pedidos.',
  grupo: 'Operación',
  formacion: 80000,
  vu: 80000,
  vuPaquete: 80000,
  tipo: 'unico',
  unidad: 'integración',
  cantidadDefault: 1,
  entregables: ['Conexión a Effi / Dropi / transportadora', 'Reglas de asignación automática', 'Notificaciones al cliente', 'Tablero de seguimiento', 'Manual de operación para tu equipo']
}, {
  id: 'proveedores',
  nombre: 'Identificar proveedores y portafolio',
  sub: 'Sourcing',
  descripcion: 'Buscamos y validamos los mejores proveedores para tu nicho: comparamos costos, calidad, tiempos de despacho y respaldo. Te entregamos una lista corta de finalistas con muestras y una recomendación para arrancar.',
  descripcionLarga: 'Vender bien empieza por comprar bien. Investigamos el mercado, contactamos proveedores en Colombia y fuera, pedimos muestras, comparamos calidad real contra precio y filtramos a los que cumplen con tu volumen esperado. Sales con un catálogo sólido y una relación comercial ya iniciada.',
  paraQuien: 'Emprendedores arrancando su tienda o marcas buscando ampliar su catálogo.',
  grupo: 'Operación',
  formacion: 200000,
  vu: 120000,
  vuPaquete: 40000,
  tipo: 'unico',
  unidad: 'búsqueda',
  cantidadDefault: 1,
  entregables: ['Brief y definición del nicho', 'Lista de 5–10 proveedores validados', 'Comparativo de costos y muestras', 'Recomendación final priorizada', 'Contactos directos abiertos']
}];

// Paquetes pre-armados (referencia de la sección "Comparativa de planes")
window.JADEMIND_PAQUETES = [{
  id: 'inicio',
  nombre: 'Inicio',
  tagline: 'Pone tu marca en línea',
  para: 'Emprendedores que están dando los primeros pasos',
  incluidos: [{
    id: 'landing',
    cantidad: 1
  }, {
    id: 'proveedores',
    cantidad: 1
  }, {
    id: 'pedidos',
    cantidad: 1
  }],
  incluyeFormacion: false
}, {
  id: 'crecimiento',
  nombre: 'Crecimiento',
  tagline: 'Empieza a vender con tráfico pago',
  para: 'Pequeñas empresas listas para escalar ventas',
  incluidos: [{
    id: 'landing',
    cantidad: 1
  }, {
    id: 'multimedia',
    cantidad: 5
  }, {
    id: 'creacion',
    cantidad: 5
  }, {
    id: 'administracion',
    cantidad: 5
  }, {
    id: 'pedidos',
    cantidad: 1
  }],
  incluyeFormacion: false,
  destacado: true
}, {
  id: 'escala',
  nombre: 'Escala',
  tagline: 'Vende 24/7 con IA y operación al máximo',
  para: 'Empresas medianas optimizando todo el embudo',
  incluidos: [{
    id: 'landing',
    cantidad: 1
  }, {
    id: 'multimedia',
    cantidad: 10
  }, {
    id: 'creacion',
    cantidad: 10
  }, {
    id: 'administracion',
    cantidad: 10
  }, {
    id: 'agente',
    cantidad: 1
  }, {
    id: 'admin-agente',
    cantidad: 1
  }, {
    id: 'pedidos',
    cantidad: 1
  }, {
    id: 'proveedores',
    cantidad: 1
  }],
  incluyeFormacion: false
}];

// Formato COP
window.formatCOP = n => {
  if (!Number.isFinite(n)) return '$0';
  return '$' + Math.round(n).toLocaleString('es-CO');
};
})();

/* ─── js/tweaks-panel.jsx ───────────────────────────────────────── */
(function () {
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  noDeckControls = false,
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  // Auto-inject a rail toggle when a <deck-stage> is on the page. The
  // toggle drives the deck's per-viewer _railVisible via window message;
  // state is mirrored from the same localStorage key the deck reads so
  // the control reflects reality across reloads. The mechanism is the
  // message — authors who want custom placement can post it directly
  // and pass noDeckControls to suppress this one.
  const hasDeckStage = React.useMemo(() => typeof document !== 'undefined' && !!document.querySelector('deck-stage'), []);
  // deck-stage enables its rail in connectedCallback, but this panel can
  // mount before that element has upgraded. The initial read catches the
  // common case; the listener covers mounting first. (Older deck-stage.js
  // copies still wait for the host's __omelette_rail_enabled postMessage —
  // same listener handles those.)
  const [railEnabled, setRailEnabled] = React.useState(() => hasDeckStage && !!document.querySelector('deck-stage')?._railEnabled);
  React.useEffect(() => {
    if (!hasDeckStage || railEnabled) return undefined;
    const onMsg = e => {
      if (e.data && e.data.type === '__omelette_rail_enabled') setRailEnabled(true);
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [hasDeckStage, railEnabled]);
  const [railVisible, setRailVisible] = React.useState(() => {
    try {
      return localStorage.getItem('deck-stage.railVisible') !== '0';
    } catch (e) {
      return true;
    }
  });
  const toggleRail = on => {
    setRailVisible(on);
    window.postMessage({
      type: '__deck_rail_visible',
      on
    }, '*');
  };
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-noncommentable": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children, hasDeckStage && railEnabled && !noDeckControls && /*#__PURE__*/React.createElement(TweakSection, {
    label: "Deck"
  }, /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Thumbnail rail",
    value: railVisible,
    onChange: toggleRail
  })))));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})();

/* ─── js/quoter.js ───────────────────────────────────────── */
(function () {
// JadeMind — Cotizador
// Reglas de paquete:
//   Activa "precios con paquete" si están seleccionados:
//     · los 3 servicios de Meta ADS (multimedia + creacion + administracion), O
//     · Landing page + Agente JadeMind
// Identificar proveedores: se paga 1 vez al inicio + (vecesAño - 1) cambios extra al año.
// Formación: pago único independiente del paquete.

// ───── PLACEHOLDERS PARAMETRIZABLES ─────
const VARIABLE_NUMERO_WHATSAPP = '573000000000'; // sin "+" ni espacios; reemplazar
const VARIABLE_EMAIL_DESTINO = 'cotizaciones@jademind.co';
const VARIABLE_LOGO_URL = typeof window !== 'undefined' && window.__resources && window.__resources.logoMark || 'assets/jademind-mark.png';
const IVA_RATE = 0.19; // 19% IVA Colombia
// ────────────────────────────────────────

const {
  useState,
  useMemo,
  useRef
} = React;
const fmtCOP = n => {
  if (!Number.isFinite(n)) return '$0';
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
    minimumFractionDigits: 0
  }).format(Math.round(n));
};

// ───── Configuración local del cotizador (sin formación, sin línea 9)
const SERV_META = ['multimedia', 'creacion', 'administracion'];
const SERV_ACTIVOS = ['landing', 'agente', 'pedidos', 'proveedores'];
const SERV_MENSUAL_FIJO = ['admin-agente'];
function precioServicio(s, paqueteActivo) {
  if (paqueteActivo && s.vuPaquete > 0 && s.vuPaquete < s.vu) return s.vuPaquete;
  return s.vu;
}
function Calculadora() {
  const all = window.JADEMIND_SERVICIOS;
  const byId = useMemo(() => Object.fromEntries(all.map(s => [s.id, s])), [all]);

  // Estado
  const [campanas, setCampanas] = useState(2);
  const [activos, setActivos] = useState(() => ({})); // { servicioId: true }
  const [formaciones, setFormaciones] = useState(() => ({})); // { servicioId: true }
  const [vecesProveedores, setVecesProveedores] = useState(1);
  const [formAbierta, setFormAbierta] = useState(false);

  // CTAs UI state
  const [emailOpen, setEmailOpen] = useState(false);
  const [emailForm, setEmailForm] = useState({
    nombre: '',
    email: '',
    empresa: '',
    telefono: ''
  });
  const [emailSent, setEmailSent] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const toggleActivo = id => setActivos(p => ({
    ...p,
    [id]: !p[id]
  }));
  const toggleForm = id => setFormaciones(p => ({
    ...p,
    [id]: !p[id]
  }));

  // ───────── Determinar si el paquete está activo
  const paqueteMeta = SERV_META.every(id => activos[id]);
  const paqueteWebAgente = activos['landing'] && activos['agente'];
  const paqueteActivo = paqueteMeta || paqueteWebAgente;
  const paqueteRazones = [];
  if (paqueteMeta) paqueteRazones.push('los 3 Meta ADS');
  if (paqueteWebAgente) paqueteRazones.push('Landing + Agente');

  // ───────── Cálculo principal
  const calc = useMemo(() => {
    let mensualFija = 0;
    let mensualVariable = 0;
    let unico = 0;
    let formacionTotal = 0;
    let cambiosExtras = 0;
    const lineas = [];
    for (const s of all) {
      if (!activos[s.id]) continue;
      const precio = precioServicio(s, paqueteActivo);
      const precioRegular = s.vu;
      const ahorraEn = paqueteActivo && precio < precioRegular;
      let detalle = '';
      let total = 0;
      if (SERV_META.includes(s.id)) {
        total = precio * campanas;
        mensualVariable += total;
        detalle = `${campanas} campañas × ${fmtCOP(precio)} / mes`;
      } else if (SERV_MENSUAL_FIJO.includes(s.id)) {
        total = precio;
        mensualFija += total;
        detalle = `mensual fijo`;
      } else if (s.id === 'proveedores') {
        total = precio; // 1 vez al inicio
        unico += total;
        const veces = Math.max(1, vecesProveedores);
        cambiosExtras += (veces - 1) * precio;
        detalle = `1 × ${fmtCOP(precio)} al inicio` + (veces > 1 ? ` (+ ${veces - 1} cambio${veces - 1 > 1 ? 's' : ''}/año)` : '');
      } else {
        // landing, agente, pedidos
        total = precio;
        unico += total;
        detalle = `pago único`;
      }
      lineas.push({
        id: s.id,
        nombre: s.nombre,
        grupo: s.grupo,
        precio,
        precioRegular,
        ahorraEn,
        total,
        detalle,
        tipo: s.tipo
      });
    }

    // Formaciones
    for (const s of all) {
      if (formaciones[s.id] && s.formacion > 0) {
        formacionTotal += s.formacion;
      }
    }
    const inicial = unico + formacionTotal;
    const mensualidad = mensualFija + mensualVariable;
    const mes1 = inicial + mensualidad;
    const anual = inicial + cambiosExtras + 12 * mensualidad;

    // IVA — calculado sobre subtotales (no sobre cada línea) para evitar redondeo acumulado
    const iniciaIva = Math.round(inicial * IVA_RATE);
    const mensualidadIva = Math.round(mensualidad * IVA_RATE);
    const mes1Iva = Math.round(mes1 * IVA_RATE);
    const anualIva = Math.round(anual * IVA_RATE);
    const mes1Final = mes1 + mes1Iva;
    const anualFinal = anual + anualIva;
    const inicialFinal = inicial + iniciaIva;
    const mensualidadFinal = mensualidad + mensualidadIva;
    return {
      lineas,
      mensualFija,
      mensualVariable,
      mensualidad,
      unico,
      formacionTotal,
      inicial,
      mes1,
      cambiosExtras,
      anual,
      iniciaIva,
      mensualidadIva,
      mes1Iva,
      anualIva,
      mes1Final,
      anualFinal,
      inicialFinal,
      mensualidadFinal
    };
  }, [activos, formaciones, campanas, vecesProveedores, paqueteActivo, all]);
  const cantidadActivos = Object.values(activos).filter(Boolean).length;
  const cantidadFormaciones = Object.values(formaciones).filter(Boolean).length;
  const tieneItems = cantidadActivos > 0 || cantidadFormaciones > 0;

  // ───────── Texto de cotización (para WhatsApp / email / PDF)
  const resumenTexto = () => {
    const lines = [];
    lines.push('*Cotización JadeMind*');
    lines.push('');
    if (paqueteActivo) lines.push(`✓ Paquete activo (${paqueteRazones.join(' + ')})`);
    if (calc.lineas.length > 0) {
      lines.push('');
      lines.push('*Servicios (antes de IVA):*');
      for (const l of calc.lineas) {
        lines.push(`• ${l.nombre} — ${fmtCOP(l.total)} (${l.detalle})`);
      }
    }
    const forms = all.filter(s => formaciones[s.id] && s.formacion > 0);
    if (forms.length) {
      lines.push('');
      lines.push('*Formación (antes de IVA):*');
      for (const f of forms) lines.push(`• ${f.nombre}: ${fmtCOP(f.formacion)}`);
    }
    lines.push('');
    lines.push('*Subtotales (antes de IVA):*');
    lines.push(`Pago único inicial: ${fmtCOP(calc.inicial)}`);
    lines.push(`Mensualidad: ${fmtCOP(calc.mensualidad)}/mes`);
    lines.push(`Total mes 1: ${fmtCOP(calc.mes1)}`);
    if (calc.cambiosExtras > 0) lines.push(`Cambios extras / año: ${fmtCOP(calc.cambiosExtras)}`);
    lines.push(`Subtotal anual: ${fmtCOP(calc.anual)}`);
    lines.push('');
    lines.push('*Inversión real (con IVA 19%):*');
    lines.push(`Mes 1: ${fmtCOP(calc.mes1)} + IVA ${fmtCOP(calc.mes1Iva)} = ${fmtCOP(calc.mes1Final)}`);
    lines.push(`Anual: ${fmtCOP(calc.anual)} + IVA ${fmtCOP(calc.anualIva)} = ${fmtCOP(calc.anualFinal)}`);
    return lines.join('\n');
  };

  // ───────── CTAs handlers
  const enviarWhatsapp = () => {
    if (!tieneItems) return;
    const msg = encodeURIComponent(resumenTexto());
    window.open(`https://wa.me/${VARIABLE_NUMERO_WHATSAPP}?text=${msg}`, '_blank', 'noopener');
  };
  const enviarEmail = e => {
    e.preventDefault();
    if (!emailForm.nombre || !emailForm.email) return;
    // mailto fallback — en producción esto va a un endpoint
    const cuerpo = encodeURIComponent(`Hola JadeMind,\n\nMe interesa esta cotización.\n\n` + `Nombre: ${emailForm.nombre}\nEmail: ${emailForm.email}\n` + `Empresa: ${emailForm.empresa || '—'}\nTeléfono: ${emailForm.telefono || '—'}\n\n` + resumenTexto());
    const asunto = encodeURIComponent('Cotización JadeMind — ' + emailForm.nombre);
    window.location.href = `mailto:${VARIABLE_EMAIL_DESTINO}?subject=${asunto}&body=${cuerpo}`;
    setEmailSent(true);
  };
  const descargarPDF = async () => {
    if (!tieneItems || pdfBusy) return;
    setPdfBusy(true);
    try {
      // Carga dinámica de jsPDF (inlined vía ext-resource-dependency cuando es standalone)
      if (!window.jspdf) {
        await new Promise((res, rej) => {
          const sc = document.createElement('script');
          sc.src = window.__resources && window.__resources.jspdf || 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
          sc.onload = res;
          sc.onerror = rej;
          document.head.appendChild(sc);
        });
      }
      const {
        jsPDF
      } = window.jspdf;
      const doc = new jsPDF({
        unit: 'pt',
        format: 'a4'
      });
      const W = doc.internal.pageSize.getWidth();
      const margin = 40;
      const accent = [54, 188, 76]; // jade
      const text = [20, 28, 22];
      const muted = [110, 120, 115];

      // Header con logo
      try {
        const img = await new Promise((res, rej) => {
          const i = new Image();
          i.crossOrigin = 'anonymous';
          i.onload = () => res(i);
          i.onerror = rej;
          i.src = VARIABLE_LOGO_URL;
        });
        const cv = document.createElement('canvas');
        cv.width = img.width;
        cv.height = img.height;
        cv.getContext('2d').drawImage(img, 0, 0);
        doc.addImage(cv.toDataURL('image/png'), 'PNG', margin, 36, 40, 40);
      } catch (e) {/* sin logo */}
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(20);
      doc.setTextColor(...text);
      doc.text('JadeMind', margin + 50, 56);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(...muted);
      doc.text('Cotización · ' + new Date().toLocaleDateString('es-CO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }), margin + 50, 72);

      // Línea separadora
      doc.setDrawColor(...accent);
      doc.setLineWidth(2);
      doc.line(margin, 96, W - margin, 96);
      let y = 124;
      if (paqueteActivo) {
        doc.setFillColor(220, 252, 226);
        doc.roundedRect(margin, y - 12, W - margin * 2, 22, 4, 4, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(34, 120, 50);
        doc.text(`Paquete activo: ${paqueteRazones.join(' + ')}`, margin + 10, y + 3);
        y += 30;
      }
      if (calc.lineas.length > 0) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(13);
        doc.setTextColor(...text);
        doc.text('Servicios seleccionados', margin, y);
        y += 20;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(...text);
        for (const l of calc.lineas) {
          if (y > 740) {
            doc.addPage();
            y = 60;
          }
          doc.text(l.nombre, margin, y);
          doc.setTextColor(...muted);
          doc.text(l.detalle, margin, y + 12);
          doc.setTextColor(...text);
          doc.text(fmtCOP(l.total), W - margin, y, {
            align: 'right'
          });
          y += 28;
        }
      }

      // Formaciones
      const forms = all.filter(s => formaciones[s.id] && s.formacion > 0);
      if (forms.length) {
        y += 8;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.text('Formación', margin, y);
        y += 16;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        for (const f of forms) {
          if (y > 760) {
            doc.addPage();
            y = 60;
          }
          doc.text(f.nombre, margin, y);
          doc.text(fmtCOP(f.formacion), W - margin, y, {
            align: 'right'
          });
          y += 18;
        }
      }

      // Subtotales (antes de IVA)
      y += 14;
      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(0.5);
      doc.line(margin, y, W - margin, y);
      y += 18;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(...text);
      doc.text('Subtotales · antes de IVA', margin, y);
      y += 18;
      const subRow = (label, val) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(...muted);
        doc.text(label, margin, y);
        doc.setTextColor(...text);
        doc.text(fmtCOP(val), W - margin, y, {
          align: 'right'
        });
        y += 18;
      };
      subRow('Pago único inicial', calc.inicial);
      subRow('Mensualidad recurrente', calc.mensualidad);
      if (calc.cambiosExtras > 0) subRow('Cambios de producto extras / año', calc.cambiosExtras);
      subRow('Total mes 1 (subtotal)', calc.mes1);
      subRow('Subtotal anual', calc.anual);

      // Bloque IVA — "Tu inversión real"
      y += 16;
      if (y > 640) {
        doc.addPage();
        y = 60;
      }
      doc.setFillColor(245, 250, 246);
      doc.roundedRect(margin, y - 12, W - margin * 2, 158, 6, 6, 'F');
      doc.setDrawColor(...accent);
      doc.setLineWidth(1);
      doc.roundedRect(margin, y - 12, W - margin * 2, 158, 6, 6, 'S');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(...text);
      doc.text('Tu inversión real (IVA 19% incluido)', margin + 14, y + 6);
      y += 32;

      // Dos columnas: Mes 1 / Anual
      const colW = (W - margin * 2 - 14) / 2;
      const col1X = margin + 14;
      const col2X = margin + 14 + colW;
      const drawCol = (xStart, title, sub, iva, totalFinal) => {
        let yy = y;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(...muted);
        doc.text(title.toUpperCase(), xStart, yy);
        yy += 16;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...muted);
        doc.text('Subtotal', xStart, yy);
        doc.setTextColor(...text);
        doc.text(fmtCOP(sub), xStart + colW - 14, yy, {
          align: 'right'
        });
        yy += 14;
        doc.setTextColor(...muted);
        doc.text('IVA 19%', xStart, yy);
        doc.setTextColor(...text);
        doc.text(fmtCOP(iva), xStart + colW - 14, yy, {
          align: 'right'
        });
        yy += 18;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.setTextColor(...text);
        doc.text('Total', xStart, yy);
        doc.setTextColor(...accent);
        doc.setFontSize(14);
        doc.text(fmtCOP(totalFinal), xStart + colW - 14, yy, {
          align: 'right'
        });
      };
      drawCol(col1X, 'Mes 1', calc.mes1, calc.mes1Iva, calc.mes1Final);
      drawCol(col2X, 'Anual', calc.anual, calc.anualIva, calc.anualFinal);

      // Footer
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...muted);
      doc.text('JadeMind · cotizaciones@jademind.co · Precios en COP. IVA 19% calculado sobre subtotal final.', margin, 800);
      doc.text('Cotización referencial. El alcance final puede ajustar el valor.', margin, 814);
      doc.save(`cotizacion-jademind-${Date.now()}.pdf`);
    } catch (err) {
      console.error('PDF error', err);
      alert('No se pudo generar el PDF. Inténtalo de nuevo.');
    } finally {
      setPdfBusy(false);
    }
  };

  // ───────── Render
  return /*#__PURE__*/React.createElement("div", {
    className: "cot"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cot-pill " + (paqueteActivo ? 'on' : ''),
    role: "status",
    "aria-live": "polite"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cot-pill-dot",
    "aria-hidden": "true"
  }), paqueteActivo ? `Paquete activo · precios con descuento aplicados (${paqueteRazones.join(' + ')})` : 'Sin paquete · activa los 3 Meta ADS, o Landing + Agente, para obtener descuento'), /*#__PURE__*/React.createElement("div", {
    className: "cot-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cot-main"
  }, /*#__PURE__*/React.createElement("section", {
    className: "cot-section"
  }, /*#__PURE__*/React.createElement("header", {
    className: "cot-section-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Campa\xF1as Meta ADS"), /*#__PURE__*/React.createElement("p", null, "Mensualidad variable seg\xFAn n\xFAmero de campa\xF1as activas. Precios antes de IVA.")), /*#__PURE__*/React.createElement("div", {
    className: "cot-counter"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "cot-campanas"
  }, "Campa\xF1as activas al mes"), /*#__PURE__*/React.createElement("div", {
    className: "qty"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setCampanas(v => Math.max(1, v - 1)),
    "aria-label": "Restar campa\xF1a"
  }, "\u2212"), /*#__PURE__*/React.createElement("input", {
    id: "cot-campanas",
    type: "number",
    min: "1",
    value: campanas,
    onChange: e => setCampanas(Math.max(1, parseInt(e.target.value) || 1))
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setCampanas(v => v + 1),
    "aria-label": "Sumar campa\xF1a"
  }, "+"))), /*#__PURE__*/React.createElement("div", {
    className: "cot-rows"
  }, SERV_META.map(id => {
    const s = byId[id];
    const precio = precioServicio(s, paqueteActivo);
    const ahorra = paqueteActivo && precio < s.vu;
    return /*#__PURE__*/React.createElement(ServiceRow, {
      key: id,
      s: s,
      on: !!activos[id],
      onToggle: () => toggleActivo(id),
      precio: precio,
      precioWas: ahorra ? s.vu : null,
      unidad: `/campaña · mes (${campanas} campaña${campanas > 1 ? 's' : ''})`,
      total: precio * campanas
    });
  }))), /*#__PURE__*/React.createElement("section", {
    className: "cot-section"
  }, /*#__PURE__*/React.createElement("header", {
    className: "cot-section-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Activos digitales"), /*#__PURE__*/React.createElement("p", null, "Pagos \xFAnicos por implementaci\xF3n.")), /*#__PURE__*/React.createElement("div", {
    className: "cot-rows"
  }, SERV_ACTIVOS.map(id => {
    const s = byId[id];
    const precio = precioServicio(s, paqueteActivo);
    const ahorra = paqueteActivo && precio < s.vu;
    const isProv = id === 'proveedores';
    return /*#__PURE__*/React.createElement("div", {
      key: id
    }, /*#__PURE__*/React.createElement(ServiceRow, {
      s: s,
      on: !!activos[id],
      onToggle: () => toggleActivo(id),
      precio: precio,
      precioWas: ahorra ? s.vu : null,
      unidad: "pago \xFAnico",
      total: precio
    }), isProv && /*#__PURE__*/React.createElement("div", {
      className: "cot-sub-counter " + (activos[id] ? '' : 'disabled')
    }, /*#__PURE__*/React.createElement("label", {
      htmlFor: "cot-veces"
    }, "Veces al a\xF1o que cambias de producto"), /*#__PURE__*/React.createElement("div", {
      className: "qty"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      disabled: !activos[id],
      onClick: () => setVecesProveedores(v => Math.max(1, v - 1)),
      "aria-label": "Restar cambios"
    }, "\u2212"), /*#__PURE__*/React.createElement("input", {
      id: "cot-veces",
      type: "number",
      min: "1",
      value: vecesProveedores,
      disabled: !activos[id],
      onChange: e => setVecesProveedores(Math.max(1, parseInt(e.target.value) || 1))
    }), /*#__PURE__*/React.createElement("button", {
      type: "button",
      disabled: !activos[id],
      onClick: () => setVecesProveedores(v => v + 1),
      "aria-label": "Sumar cambios"
    }, "+")), /*#__PURE__*/React.createElement("span", {
      className: "cot-sub-hint"
    }, "El primer cambio va incluido. Cada cambio adicional cuesta ", fmtCOP(precio), ".")));
  }))), /*#__PURE__*/React.createElement("section", {
    className: "cot-section"
  }, /*#__PURE__*/React.createElement("header", {
    className: "cot-section-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Operaci\xF3n mensual fija"), /*#__PURE__*/React.createElement("p", null, "Cargos recurrentes que no dependen de volumen.")), /*#__PURE__*/React.createElement("div", {
    className: "cot-rows"
  }, SERV_MENSUAL_FIJO.map(id => {
    const s = byId[id];
    const precio = precioServicio(s, paqueteActivo);
    return /*#__PURE__*/React.createElement(ServiceRow, {
      key: id,
      s: s,
      on: !!activos[id],
      onToggle: () => toggleActivo(id),
      precio: precio,
      precioWas: null,
      unidad: "mensual fijo",
      total: precio
    });
  }))), /*#__PURE__*/React.createElement("section", {
    className: "cot-section"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "cot-collapse-head " + (formAbierta ? 'on' : ''),
    onClick: () => setFormAbierta(v => !v),
    "aria-expanded": formAbierta
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", null, "Formaci\xF3n opcional"), /*#__PURE__*/React.createElement("p", null, "Aprende a operar cada l\xEDnea por tu cuenta. Pago \xFAnico por curso.")), /*#__PURE__*/React.createElement("span", {
    className: "cot-chev",
    "aria-hidden": "true"
  }, formAbierta ? '−' : '+')), formAbierta && /*#__PURE__*/React.createElement("div", {
    className: "cot-rows cot-rows-tight"
  }, all.filter(s => s.formacion > 0).map(s => /*#__PURE__*/React.createElement("label", {
    key: s.id,
    className: "cot-form-row " + (formaciones[s.id] ? 'on' : '')
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: !!formaciones[s.id],
    onChange: () => toggleForm(s.id)
  }), /*#__PURE__*/React.createElement("span", {
    className: "cot-check",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "cot-form-name"
  }, s.nombre), /*#__PURE__*/React.createElement("span", {
    className: "cot-form-price"
  }, fmtCOP(s.formacion))))))), /*#__PURE__*/React.createElement("aside", {
    className: "cot-resumen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cot-resumen-inner"
  }, /*#__PURE__*/React.createElement("header", null, /*#__PURE__*/React.createElement("div", {
    className: "micro-head"
  }, "Resumen en vivo"), /*#__PURE__*/React.createElement("h3", null, "Tu cotizaci\xF3n")), !tieneItems ? /*#__PURE__*/React.createElement("div", {
    className: "cot-empty"
  }, "Activa al menos un servicio o una formaci\xF3n para ver el c\xE1lculo.") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "cot-subt-label"
  }, "Subtotales \xB7 antes de IVA"), /*#__PURE__*/React.createElement("div", {
    className: "cot-met"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cot-met-row"
  }, /*#__PURE__*/React.createElement("span", null, "Pago \xFAnico inicial"), /*#__PURE__*/React.createElement("strong", null, fmtCOP(calc.inicial))), /*#__PURE__*/React.createElement("div", {
    className: "cot-met-sub"
  }, /*#__PURE__*/React.createElement("span", null, "Implementaci\xF3n"), /*#__PURE__*/React.createElement("span", null, fmtCOP(calc.unico))), calc.formacionTotal > 0 && /*#__PURE__*/React.createElement("div", {
    className: "cot-met-sub"
  }, /*#__PURE__*/React.createElement("span", null, "Formaci\xF3n"), /*#__PURE__*/React.createElement("span", null, fmtCOP(calc.formacionTotal))), /*#__PURE__*/React.createElement("div", {
    className: "cot-met-row mt"
  }, /*#__PURE__*/React.createElement("span", null, "Mensualidad recurrente"), /*#__PURE__*/React.createElement("strong", null, fmtCOP(calc.mensualidad), /*#__PURE__*/React.createElement("small", null, "/mes"))), calc.mensualVariable > 0 && /*#__PURE__*/React.createElement("div", {
    className: "cot-met-sub"
  }, /*#__PURE__*/React.createElement("span", null, "Variable (campa\xF1as)"), /*#__PURE__*/React.createElement("span", null, fmtCOP(calc.mensualVariable))), calc.mensualFija > 0 && /*#__PURE__*/React.createElement("div", {
    className: "cot-met-sub"
  }, /*#__PURE__*/React.createElement("span", null, "Fija"), /*#__PURE__*/React.createElement("span", null, fmtCOP(calc.mensualFija))), /*#__PURE__*/React.createElement("div", {
    className: "cot-met-divider"
  }), /*#__PURE__*/React.createElement("div", {
    className: "cot-met-row big"
  }, /*#__PURE__*/React.createElement("span", null, "Total mes 1"), /*#__PURE__*/React.createElement("strong", null, fmtCOP(calc.mes1))), calc.cambiosExtras > 0 && /*#__PURE__*/React.createElement("div", {
    className: "cot-met-row sm"
  }, /*#__PURE__*/React.createElement("span", null, "Cambios de producto extras / a\xF1o"), /*#__PURE__*/React.createElement("strong", null, fmtCOP(calc.cambiosExtras))), /*#__PURE__*/React.createElement("div", {
    className: "cot-met-row big"
  }, /*#__PURE__*/React.createElement("span", null, "Subtotal anual"), /*#__PURE__*/React.createElement("strong", null, fmtCOP(calc.anual)))), /*#__PURE__*/React.createElement("div", {
    className: "cot-iva"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cot-iva-eyebrow"
  }, "Tu inversi\xF3n real"), /*#__PURE__*/React.createElement("span", {
    className: "cot-iva-hint"
  }, "con IVA 19% incluido")), /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-col-title"
  }, "Mes 1"), /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-line subtotal"
  }, /*#__PURE__*/React.createElement("span", null, "Subtotal"), /*#__PURE__*/React.createElement("span", null, fmtCOP(calc.mes1))), /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-line iva"
  }, /*#__PURE__*/React.createElement("span", null, "IVA 19%"), /*#__PURE__*/React.createElement("span", null, fmtCOP(calc.mes1Iva))), /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-line total"
  }, /*#__PURE__*/React.createElement("span", null, "Total"), /*#__PURE__*/React.createElement("strong", null, fmtCOP(calc.mes1Final)))), /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-col-title"
  }, "Anual"), /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-line subtotal"
  }, /*#__PURE__*/React.createElement("span", null, "Subtotal"), /*#__PURE__*/React.createElement("span", null, fmtCOP(calc.anual))), /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-line iva"
  }, /*#__PURE__*/React.createElement("span", null, "IVA 19%"), /*#__PURE__*/React.createElement("span", null, fmtCOP(calc.anualIva))), /*#__PURE__*/React.createElement("div", {
    className: "cot-iva-line total"
  }, /*#__PURE__*/React.createElement("span", null, "Total"), /*#__PURE__*/React.createElement("strong", null, fmtCOP(calc.anualFinal))))))), /*#__PURE__*/React.createElement("div", {
    className: "cot-ctas"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "cot-cta wa",
    onClick: enviarWhatsapp,
    disabled: !tieneItems
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20.5 3.5A11 11 0 0 0 2.7 17.2L2 22l4.9-1.3A11 11 0 1 0 20.5 3.5zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-2.9.8.8-2.8-.2-.3a9 9 0 1 1 7.2 3.8zm5-6.7c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5 0-.2 0-.4 0-.5-.1-.1-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1 2.9 1.2 3.1c.1.2 2.1 3.2 5 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.2-.3-.2-.5-.3z"
  })), "Enviar por WhatsApp"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "cot-cta secondary",
    onClick: () => setEmailOpen(v => !v),
    disabled: !tieneItems
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "5",
    width: "18",
    height: "14",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 7l9 6 9-6"
  })), "Recibir por email"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "cot-cta secondary",
    onClick: descargarPDF,
    disabled: !tieneItems || pdfBusy
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3v12m0 0l-4-4m4 4l4-4M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"
  })), pdfBusy ? 'Generando…' : 'Descargar PDF')), emailOpen && /*#__PURE__*/React.createElement("form", {
    className: "cot-email-form",
    onSubmit: enviarEmail
  }, emailSent ? /*#__PURE__*/React.createElement("div", {
    className: "cot-email-ok"
  }, /*#__PURE__*/React.createElement("strong", null, "\xA1Listo!"), " Abrimos tu cliente de correo con la cotizaci\xF3n lista para enviar.", /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "cot-cta secondary",
    onClick: () => {
      setEmailOpen(false);
      setEmailSent(false);
    }
  }, "Cerrar")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "cot-email-grid"
  }, /*#__PURE__*/React.createElement("label", {
    className: "field"
  }, /*#__PURE__*/React.createElement("span", null, "Nombre *"), /*#__PURE__*/React.createElement("input", {
    value: emailForm.nombre,
    onChange: e => setEmailForm({
      ...emailForm,
      nombre: e.target.value
    }),
    required: true
  })), /*#__PURE__*/React.createElement("label", {
    className: "field"
  }, /*#__PURE__*/React.createElement("span", null, "Email *"), /*#__PURE__*/React.createElement("input", {
    type: "email",
    value: emailForm.email,
    onChange: e => setEmailForm({
      ...emailForm,
      email: e.target.value
    }),
    required: true
  })), /*#__PURE__*/React.createElement("label", {
    className: "field"
  }, /*#__PURE__*/React.createElement("span", null, "Empresa"), /*#__PURE__*/React.createElement("input", {
    value: emailForm.empresa,
    onChange: e => setEmailForm({
      ...emailForm,
      empresa: e.target.value
    })
  })), /*#__PURE__*/React.createElement("label", {
    className: "field"
  }, /*#__PURE__*/React.createElement("span", null, "Tel\xE9fono"), /*#__PURE__*/React.createElement("input", {
    value: emailForm.telefono,
    onChange: e => setEmailForm({
      ...emailForm,
      telefono: e.target.value
    })
  }))), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "cot-cta"
  }, "Enviar cotizaci\xF3n"))), /*#__PURE__*/React.createElement("p", {
    className: "cot-fineprint"
  }, "Precios en COP, ", /*#__PURE__*/React.createElement("strong", null, "antes de IVA"), ". El IVA del 19% se calcula sobre el subtotal final. Cotizaci\xF3n referencial; el alcance final puede ajustar el valor.")))));
}

// ───── Fila de servicio reutilizable
function ServiceRow({
  s,
  on,
  onToggle,
  precio,
  precioWas,
  unidad,
  total
}) {
  const inputId = `cot-row-${s.id}`;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    className: "cot-row " + (on ? 'on' : '')
  }, /*#__PURE__*/React.createElement("input", {
    id: inputId,
    type: "checkbox",
    checked: on,
    onChange: onToggle
  }), /*#__PURE__*/React.createElement("span", {
    className: "cot-check",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "cot-row-info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cot-row-name"
  }, s.nombre, " ", /*#__PURE__*/React.createElement("span", {
    className: "cot-row-grupo"
  }, s.grupo)), /*#__PURE__*/React.createElement("div", {
    className: "cot-row-sub"
  }, s.sub)), /*#__PURE__*/React.createElement("div", {
    className: "cot-row-price"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cot-row-price-main"
  }, fmtCOP(precio), precioWas && /*#__PURE__*/React.createElement("span", {
    className: "cot-row-was"
  }, fmtCOP(precioWas))), /*#__PURE__*/React.createElement("div", {
    className: "cot-row-price-sub"
  }, unidad)), /*#__PURE__*/React.createElement("div", {
    className: "cot-row-total"
  }, /*#__PURE__*/React.createElement("span", {
    className: "micro-head"
  }, "subtotal"), /*#__PURE__*/React.createElement("strong", null, on ? fmtCOP(total) : '—')));
}
window.Calculadora = Calculadora;
})();

/* ─── js/portfolio.jsx ───────────────────────────────────────── */
(function () {
// JadeMind — portafolio interactivo
const {
  useState,
  useEffect,
  useMemo,
  useRef
} = React;

// ───────────────────────── Tweaks defaults
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "#00A86B",
  "modoOscuro": true,
  "tipografia": "moderna"
} /*EDITMODE-END*/;
const PALETAS = {
  '#00A86B': {
    accent: '#00A86B',
    accent2: '#008F5A',
    glow: 'rgba(61, 220, 151, 0.35)',
    mint: '#3DDC97',
    name: 'Jade JadeMind'
  },
  '#3DDC97': {
    accent: '#3DDC97',
    accent2: '#00A86B',
    glow: 'rgba(61, 220, 151, 0.4)',
    mint: '#7CEFB8',
    name: 'Mint claro'
  },
  '#E6A33B': {
    accent: 'oklch(0.78 0.15 70)',
    accent2: 'oklch(0.68 0.15 70)',
    glow: 'oklch(0.78 0.15 70 / 0.35)',
    mint: 'oklch(0.85 0.12 75)',
    name: 'Ámbar'
  },
  '#4D88E6': {
    accent: 'oklch(0.72 0.16 245)',
    accent2: 'oklch(0.62 0.16 245)',
    glow: 'oklch(0.72 0.16 245 / 0.35)',
    mint: 'oklch(0.82 0.12 245)',
    name: 'Cobalto'
  }
};
const PALETA_DEFAULT_KEY = '#00A86B';
const FUENTES = {
  moderna: {
    display: "'Inter Tight', system-ui, sans-serif",
    body: "'Inter Tight', system-ui, sans-serif",
    weight: 700
  },
  geometrica: {
    display: "'Space Grotesk', system-ui, sans-serif",
    body: "'Space Grotesk', system-ui, sans-serif",
    weight: 700
  },
  editorial: {
    display: "'Fraunces', Georgia, serif",
    body: "'Inter Tight', system-ui, sans-serif",
    weight: 600
  }
};

// ───────────────────────── Logo
function Logo() {
  return /*#__PURE__*/React.createElement("div", {
    className: "logo"
  }, /*#__PURE__*/React.createElement("img", {
    src: "img/logo-nav.png",
    alt: "JadeMind"
  }));
}

// ───────────────────────── Nav
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onS, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onS);
  }, []);
  return /*#__PURE__*/React.createElement("nav", {
    className: "nav " + (scrolled ? 'scrolled' : '')
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    className: "nav-logo"
  }, /*#__PURE__*/React.createElement(Logo, {
    size: 22
  })), /*#__PURE__*/React.createElement("div", {
    className: "nav-links",
    style: {
      fontSize: "20px",
      fontWeight: "500"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#servicios",
    style: {
      fontSize: "20px"
    }
  }, "Servicios"), /*#__PURE__*/React.createElement("a", {
    href: "#detalle",
    style: {
      fontSize: "20px"
    }
  }, "Detalle"), /*#__PURE__*/React.createElement("a", {
    href: "#calculadora",
    style: {
      fontSize: "20px"
    }
  }, "Calculadora"), /*#__PURE__*/React.createElement("a", {
    href: "#planes",
    style: {
      fontSize: "20px"
    }
  }, "Planes"), /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    style: {
      fontSize: "20px"
    }
  }, "Contacto")), /*#__PURE__*/React.createElement("a", {
    href: "#calculadora",
    className: "btn-primary nav-cta"
  }, "Cotizar \u2192"));
}

// ───────────────────────── Hero
function Hero() {
  return /*#__PURE__*/React.createElement("header", {
    className: "hero",
    id: "top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-left"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Portafolio de servicios \xB7 2026"), /*#__PURE__*/React.createElement("h1", {
    className: "hero-title"
  },
    /*#__PURE__*/React.createElement("span", { className: "ht-line" }, "Vendemos por ti"),
    /*#__PURE__*/React.createElement("span", { className: "ht-line" }, "con ", /*#__PURE__*/React.createElement("em", null, "tr\xE1fico"), ", ", /*#__PURE__*/React.createElement("em", null, "web")),
    /*#__PURE__*/React.createElement("span", { className: "ht-line" }, "y ", /*#__PURE__*/React.createElement("em", null, "agentes"), ".")
  ), /*#__PURE__*/React.createElement("p", {
    className: "hero-sub"
  }, "JadeMind opera la cadena completa de venta digital para emprendedores, peque\xF1as y medianas empresas: desde el contenido, las campa\xF1as en Meta ADS, la landing, el agente virtual de ventas y la automatizaci\xF3n de pedidos."), /*#__PURE__*/React.createElement("div", {
    className: "hero-cta"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#calculadora",
    className: "btn-primary"
  }, "Calcula tu paquete"), /*#__PURE__*/React.createElement("a", {
    href: "#servicios",
    className: "btn-ghost"
  }, "Ver l\xEDneas de servicio")), /*#__PURE__*/React.createElement("div", {
    className: "hero-meta"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "9"), /*#__PURE__*/React.createElement("span", null, "l\xEDneas de servicio")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "3"), /*#__PURE__*/React.createElement("span", null, "paquetes prearmados")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "~30%"), /*#__PURE__*/React.createElement("span", null, "de ahorro en modo paquete")))), /*#__PURE__*/React.createElement("div", {
    className: "hero-right",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gyro"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gyro-core"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gyro-core-halo"
  }), /*#__PURE__*/React.createElement("div", {
    className: "gyro-core-shell"
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources.logoMark,
    alt: "JadeMind"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "gyro-ring r-x"
  }, /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("div", {
    className: "gyro-ring r-y"
  }, /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("div", {
    className: "gyro-ring r-z"
  }, /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("div", {
    className: "gyro-ring r-outer"
  }, /*#__PURE__*/React.createElement("span", null))))));
}

// ───────────────────────── Servicios cards
const ICONOS = {
  multimedia: 'M3 6h14M3 12h10M3 18h14M19 6l2 6-2 6',
  creacion: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  administracion: 'M3 16l4-4 4 3 6-7 4 4',
  landing: 'M3 5h18v4H3zM3 11h11v9H3zM16 11h5v4h-5zM16 17h5v3h-5z',
  agente: 'M12 3l3 6 6 1-4.5 4 1 6L12 17l-5.5 3 1-6L3 10l6-1z',
  'admin-agente': 'M12 6v6l4 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  pedidos: 'M4 7l8-4 8 4-8 4zM4 7v10l8 4M20 7v10l-8 4M8 5v4M16 5v4',
  proveedores: 'M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  formacion: 'M3 8l9-5 9 5-9 5zM7 11v6c0 1.5 2.5 3 5 3s5-1.5 5-3v-6'
};
function ServiciosGrid({
  onPick
}) {
  const servicios = window.JADEMIND_SERVICIOS;
  return /*#__PURE__*/React.createElement("section", {
    id: "servicios",
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "L\xEDneas de servicio"), /*#__PURE__*/React.createElement("h2", null, "Nueve m\xF3dulos. Un sistema.")), /*#__PURE__*/React.createElement("p", {
    className: "section-sub"
  }, "Cada l\xEDnea funciona por separado o en paquete. Mezcla las que necesites seg\xFAn el momento de tu negocio.")), /*#__PURE__*/React.createElement("div", {
    className: "srv-grid"
  }, servicios.map((s, i) => /*#__PURE__*/React.createElement("article", {
    key: s.id,
    className: "srv-card",
    style: {
      animationDelay: `${i * 40}ms`
    },
    onClick: () => onPick(s.id)
  }, /*#__PURE__*/React.createElement("div", {
    className: "srv-card-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "srv-card-num"
  }, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
    className: "srv-card-icon",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: ICONOS[s.id] || 'M4 4h16v16H4z'
  })))), /*#__PURE__*/React.createElement("h3", {
    className: "srv-card-title"
  }, s.nombre), /*#__PURE__*/React.createElement("div", {
    className: "srv-card-grupo"
  }, s.grupo), /*#__PURE__*/React.createElement("p", {
    className: "srv-card-desc"
  }, s.descripcion), /*#__PURE__*/React.createElement("div", {
    className: "srv-card-foot"
  }, /*#__PURE__*/React.createElement("div", {
    className: "srv-card-price"
  }, s.vu > 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, "desde ", /*#__PURE__*/React.createElement("strong", null, window.formatCOP(s.vuPaquete > 0 && s.vuPaquete < s.vu ? s.vuPaquete : s.vu)), /*#__PURE__*/React.createElement("span", {
    className: "srv-card-freq"
  }, s.tipo === 'mensual-fijo' ? '/mes' : s.tipo === 'mensual' ? `/${s.unidad} mes` : `/${s.unidad} único`)) : /*#__PURE__*/React.createElement("span", {
    className: "muted"
  }, s.notaPrecio || 'Por cotizar')), /*#__PURE__*/React.createElement("span", {
    className: "srv-card-arrow"
  }, "\u2192"))))));
}

// ───────────────────────── Detalle
function DetalleServicio({
  servicioId,
  setServicioId
}) {
  const servicios = window.JADEMIND_SERVICIOS;
  const s = servicios.find(x => x.id === servicioId) || servicios[0];
  return /*#__PURE__*/React.createElement("section", {
    id: "detalle",
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Detalle de la l\xEDnea"), /*#__PURE__*/React.createElement("h2", null, "\xBFQu\xE9 incluye cada m\xF3dulo?")), /*#__PURE__*/React.createElement("p", {
    className: "section-sub"
  }, "Escoge una l\xEDnea para ver su descripci\xF3n ampliada, entregables y modelo de cobro.")), /*#__PURE__*/React.createElement("div", {
    className: "detalle"
  }, /*#__PURE__*/React.createElement("div", {
    className: "detalle-tabs",
    role: "tablist"
  }, servicios.map(x => /*#__PURE__*/React.createElement("button", {
    key: x.id,
    role: "tab",
    "aria-selected": x.id === s.id,
    className: "detalle-tab " + (x.id === s.id ? 'on' : ''),
    onClick: () => setServicioId(x.id)
  }, x.nombre))), /*#__PURE__*/React.createElement("div", {
    className: "detalle-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "detalle-left"
  }, /*#__PURE__*/React.createElement("div", {
    className: "detalle-grupo"
  }, s.grupo, " \xB7 ", s.sub), /*#__PURE__*/React.createElement("h3", {
    className: "detalle-titulo"
  }, s.nombre), /*#__PURE__*/React.createElement("p", {
    className: "detalle-desc"
  }, s.descripcion), s.descripcionLarga && /*#__PURE__*/React.createElement("p", {
    className: "detalle-desc-larga"
  }, s.descripcionLarga), s.paraQuien && /*#__PURE__*/React.createElement("div", {
    className: "detalle-para"
  }, /*#__PURE__*/React.createElement("div", {
    className: "micro-head"
  }, "Para qui\xE9n es"), /*#__PURE__*/React.createElement("p", null, s.paraQuien)), /*#__PURE__*/React.createElement("div", {
    className: "detalle-entregables"
  }, /*#__PURE__*/React.createElement("div", {
    className: "micro-head"
  }, "Qu\xE9 entregamos"), /*#__PURE__*/React.createElement("ul", null, s.entregables.map((e, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, e))))), /*#__PURE__*/React.createElement("div", {
    className: "detalle-right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pricing-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "micro-head"
  }, "Modelo de cobro"), /*#__PURE__*/React.createElement("div", {
    className: "pricing-row"
  }, /*#__PURE__*/React.createElement("span", null, "Formaci\xF3n inicial"), /*#__PURE__*/React.createElement("strong", null, s.formacion > 0 ? window.formatCOP(s.formacion) : '—')), /*#__PURE__*/React.createElement("div", {
    className: "pricing-row"
  }, /*#__PURE__*/React.createElement("span", null, "Valor unitario"), /*#__PURE__*/React.createElement("strong", null, s.vu > 0 ? window.formatCOP(s.vu) : '—')), /*#__PURE__*/React.createElement("div", {
    className: "pricing-row hl"
  }, /*#__PURE__*/React.createElement("span", null, "Valor con paquete"), /*#__PURE__*/React.createElement("strong", null, s.vuPaquete > 0 ? window.formatCOP(s.vuPaquete) : '—', s.vuPaquete > 0 && s.vuPaquete < s.vu && /*#__PURE__*/React.createElement("span", {
    className: "save"
  }, "\u2212", Math.round((1 - s.vuPaquete / s.vu) * 100), "%"))), /*#__PURE__*/React.createElement("div", {
    className: "pricing-divider"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pricing-meta"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Frecuencia"), /*#__PURE__*/React.createElement("strong", null, s.tipo === 'mensual-fijo' ? 'Mensual fijo' : s.tipo === 'mensual' ? 'Mensual' : 'Pago único')), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Unidad"), /*#__PURE__*/React.createElement("strong", null, s.unidad))), /*#__PURE__*/React.createElement("a", {
    href: "#calculadora",
    className: "btn-primary block"
  }, "Calcular en paquete \u2192"))))));
}

// ───────────────────────── Comparativa de planes
function Comparativa() {
  const servicios = window.JADEMIND_SERVICIOS;
  const paquetes = window.JADEMIND_PAQUETES;
  const byId = Object.fromEntries(servicios.map(s => [s.id, s]));
  const calculados = paquetes.map(p => {
    const ids = p.incluidos.map(i => i.id);
    const tieneMeta = ['multimedia', 'creacion', 'administracion'].every(id => ids.includes(id));
    const tieneWebAgente = ids.includes('landing') && ids.includes('agente');
    const usaPaquete = tieneMeta || tieneWebAgente;
    let mensual = 0,
      unico = 0;
    const lineas = [];
    for (const it of p.incluidos) {
      const s = byId[it.id];
      const precio = usaPaquete && s.vuPaquete > 0 && s.vuPaquete < s.vu ? s.vuPaquete : s.vu;
      const total = precio * it.cantidad;
      if (s.tipo === 'mensual' || s.tipo === 'mensual-fijo') {
        mensual += s.tipo === 'mensual-fijo' ? precio : total;
      } else {
        unico += total;
      }
      lineas.push({
        ...s,
        cantidad: it.cantidad,
        total,
        tipo: s.tipo
      });
    }
    return {
      ...p,
      mensual,
      unico,
      lineas
    };
  });
  return /*#__PURE__*/React.createElement("section", {
    id: "planes",
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Comparativa de planes"), /*#__PURE__*/React.createElement("h2", null, "Tres puntos de partida.")), /*#__PURE__*/React.createElement("p", {
    className: "section-sub"
  }, "\xBFNo sabes por d\xF3nde empezar? Estos paquetes prearmados cubren los caminos m\xE1s comunes. Siempre se pueden personalizar en la calculadora.")), /*#__PURE__*/React.createElement("div", {
    className: "planes-grid"
  }, calculados.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    className: "plan-card " + (p.destacado ? 'destacado' : '')
  }, p.destacado && /*#__PURE__*/React.createElement("div", {
    className: "plan-tag"
  }, "M\xE1s popular"), /*#__PURE__*/React.createElement("div", {
    className: "plan-name"
  }, p.nombre), /*#__PURE__*/React.createElement("div", {
    className: "plan-tagline"
  }, p.tagline), /*#__PURE__*/React.createElement("div", {
    className: "plan-para"
  }, p.para), /*#__PURE__*/React.createElement("div", {
    className: "plan-prices"
  }, /*#__PURE__*/React.createElement("div", {
    className: "plan-price-line"
  }, /*#__PURE__*/React.createElement("span", null, "Inversi\xF3n inicial"), /*#__PURE__*/React.createElement("strong", null, window.formatCOP(p.unico))), /*#__PURE__*/React.createElement("div", {
    className: "plan-price-line big"
  }, /*#__PURE__*/React.createElement("span", null, "Mensualidad"), /*#__PURE__*/React.createElement("strong", null, window.formatCOP(p.mensual), /*#__PURE__*/React.createElement("span", {
    className: "mes"
  }, "/mes")))), /*#__PURE__*/React.createElement("ul", {
    className: "plan-list"
  }, p.lineas.map(l => /*#__PURE__*/React.createElement("li", {
    key: l.id
  }, /*#__PURE__*/React.createElement("span", {
    className: "plan-check"
  }, "\u2713"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, l.nombre), l.cantidad > 1 && /*#__PURE__*/React.createElement("span", {
    className: "plan-qty"
  }, " \xD7 ", l.cantidad), l.tipo === 'mensual' && /*#__PURE__*/React.createElement("span", {
    className: "plan-freq"
  }, " \xB7 mensual"), l.tipo === 'mensual-fijo' && /*#__PURE__*/React.createElement("span", {
    className: "plan-freq"
  }, " \xB7 mensual fijo"))))), /*#__PURE__*/React.createElement("a", {
    href: "#calculadora",
    className: "btn-primary block"
  }, "Personalizar este plan \u2192")))));
}

// ───────────────────────── Contacto
function Contacto() {
  const [form, setForm] = useState({
    nombre: '',
    empresa: '',
    email: '',
    telefono: '',
    mensaje: ''
  });
  const [sent, setSent] = useState(false);
  const [cot, setCot] = useState(null);
  useEffect(() => {
    try {
      const c = sessionStorage.getItem('jm_cot');
      if (c) setCot(JSON.parse(c));
    } catch (e) {}
    const handler = () => {
      try {
        setCot(JSON.parse(sessionStorage.getItem('jm_cot') || 'null'));
      } catch (e) {}
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);
  const submit = e => {
    e.preventDefault();
    if (!form.nombre || !form.email) return;
    setSent(true);
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "contacto",
    className: "section contacto-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "contacto-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "contacto-left"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Hablemos"), /*#__PURE__*/React.createElement("h2", {
    className: "contacto-title"
  }, "\xBFListos para arrancar?"), /*#__PURE__*/React.createElement("p", {
    className: "contacto-sub"
  }, "D\xE9janos tus datos y la cotizaci\xF3n que armaste. Te contactamos en menos de 24 horas h\xE1biles con la propuesta detallada."), cot && cot.lineas && cot.lineas.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "contacto-cot"
  }, /*#__PURE__*/React.createElement("div", {
    className: "micro-head"
  }, "Tu cotizaci\xF3n armada"), /*#__PURE__*/React.createElement("ul", null, cot.lineas.map((l, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("span", null, l.nombre, " ", l.cantidad > 1 ? `× ${l.cantidad}` : ''), /*#__PURE__*/React.createElement("strong", null, window.formatCOP(l.total))))), /*#__PURE__*/React.createElement("div", {
    className: "contacto-cot-tot"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Inicial"), /*#__PURE__*/React.createElement("strong", null, window.formatCOP((cot.unico || 0) + (cot.formacion || 0)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Mensual"), /*#__PURE__*/React.createElement("strong", null, window.formatCOP(cot.mensual || 0), "/mes"))))), /*#__PURE__*/React.createElement("form", {
    className: "contacto-form",
    onSubmit: submit
  }, sent ? /*#__PURE__*/React.createElement("div", {
    className: "contacto-ok"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ok-mark"
  }, "\u2713"), /*#__PURE__*/React.createElement("h3", null, "\xA1Mensaje enviado!"), /*#__PURE__*/React.createElement("p", null, "Te contactaremos en menos de 24 horas h\xE1biles, ", form.nombre.split(' ')[0], "."), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: () => {
      setSent(false);
      setForm({
        nombre: '',
        empresa: '',
        email: '',
        telefono: '',
        mensaje: ''
      });
    }
  }, "Enviar otro mensaje")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, "Nombre completo *"), /*#__PURE__*/React.createElement("input", {
    value: form.nombre,
    onChange: e => setForm({
      ...form,
      nombre: e.target.value
    }),
    placeholder: "Ej. Mar\xEDa Rodr\xEDguez",
    required: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "field-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, "Empresa"), /*#__PURE__*/React.createElement("input", {
    value: form.empresa,
    onChange: e => setForm({
      ...form,
      empresa: e.target.value
    }),
    placeholder: "Nombre de tu empresa"
  })), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, "Tel\xE9fono"), /*#__PURE__*/React.createElement("input", {
    value: form.telefono,
    onChange: e => setForm({
      ...form,
      telefono: e.target.value
    }),
    placeholder: "+57"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, "Email *"), /*#__PURE__*/React.createElement("input", {
    type: "email",
    value: form.email,
    onChange: e => setForm({
      ...form,
      email: e.target.value
    }),
    placeholder: "tu@email.com",
    required: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, "Cu\xE9ntanos brevemente"), /*#__PURE__*/React.createElement("textarea", {
    rows: "4",
    value: form.mensaje,
    onChange: e => setForm({
      ...form,
      mensaje: e.target.value
    }),
    placeholder: "A qu\xE9 se dedica tu empresa y qu\xE9 quieres lograr\u2026"
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "btn-primary block"
  }, "Enviar solicitud \u2192"), /*#__PURE__*/React.createElement("p", {
    className: "form-fineprint"
  }, "Al enviar aceptas que JadeMind te contacte por los datos provistos.")))));
}

// ───────────────────────── Footer
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer-inner"
  }, /*#__PURE__*/React.createElement(Logo, {
    size: 20
  }), /*#__PURE__*/React.createElement("div", {
    className: "footer-meta"
  }, "\xA9 ", new Date().getFullYear(), " JadeMind \xB7 Bogot\xE1, Colombia \xB7 Precios en COP"), /*#__PURE__*/React.createElement("div", {
    className: "footer-links"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#servicios"
  }, "Servicios"), /*#__PURE__*/React.createElement("a", {
    href: "#calculadora"
  }, "Calculadora"), /*#__PURE__*/React.createElement("a", {
    href: "#contacto"
  }, "Contacto"))));
}

// ───────────────────────── App
function App() {
  const [tweaks, setTweak] = window.useTweaks(TWEAK_DEFAULTS);
  const [servicioId, setServicioId] = useState('multimedia');
  const palette = PALETAS[tweaks.palette] || PALETAS[PALETA_DEFAULT_KEY];
  const fuente = FUENTES[tweaks.tipografia] || FUENTES.moderna;
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent', palette.accent);
    r.style.setProperty('--accent-2', palette.accent2);
    r.style.setProperty('--glow', palette.glow);
    if (palette.mint) r.style.setProperty('--mint', palette.mint);
    r.style.setProperty('--ff-display', fuente.display);
    r.style.setProperty('--ff-body', fuente.body);
    r.style.setProperty('--fw-display', fuente.weight);
    document.body.classList.toggle('light', !tweaks.modoOscuro);
  }, [tweaks]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Nav, null), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(ServiciosGrid, {
    onPick: id => {
      setServicioId(id);
      setTimeout(() => document.getElementById('detalle')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      }), 50);
    }
  }), /*#__PURE__*/React.createElement(DetalleServicio, {
    servicioId: servicioId,
    setServicioId: setServicioId
  }), /*#__PURE__*/React.createElement("section", {
    id: "calculadora",
    className: "section calc-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Calculadora"), /*#__PURE__*/React.createElement("h2", null, "Arma tu paquete a la carta.")), /*#__PURE__*/React.createElement("p", {
    className: "section-sub"
  }, "Activa solo los m\xF3dulos que necesitas. Combina los ", /*#__PURE__*/React.createElement("strong", null, "3 Meta ADS"), " o", /*#__PURE__*/React.createElement("strong", null, " Landing + Agente"), " y aplican autom\xE1ticamente precios con descuento.")), /*#__PURE__*/React.createElement(window.Calculadora, null)), /*#__PURE__*/React.createElement(Comparativa, null), /*#__PURE__*/React.createElement(Contacto, null), /*#__PURE__*/React.createElement(Footer, null), /*#__PURE__*/React.createElement(window.TweaksPanel, {
    title: "Tweaks"
  }, /*#__PURE__*/React.createElement(window.TweakSection, {
    label: "Color principal"
  }, /*#__PURE__*/React.createElement(window.TweakColor, {
    label: "Paleta",
    value: tweaks.palette,
    options: Object.keys(PALETAS),
    onChange: v => setTweak('palette', v)
  })), /*#__PURE__*/React.createElement(window.TweakSection, {
    label: "Apariencia"
  }, /*#__PURE__*/React.createElement(window.TweakToggle, {
    label: "Modo oscuro",
    value: tweaks.modoOscuro,
    onChange: v => setTweak('modoOscuro', v)
  })), /*#__PURE__*/React.createElement(window.TweakSection, {
    label: "Tipograf\xEDa"
  }, /*#__PURE__*/React.createElement(window.TweakRadio, {
    label: "Familia",
    value: tweaks.tipografia,
    options: ['moderna', 'geometrica', 'editorial'],
    onChange: v => setTweak('tipografia', v)
  }))));
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(/*#__PURE__*/React.createElement(App, null));
})();
