// Dibuja el sitio a partir de los textos de contenido.js.
// Aquí no hay textos para el visitante.

// ---------- Idioma ----------

const CLAVE_IDIOMA = 'orion-idioma';
let enIngles = idiomaInicial();

// La primera vez se usa el idioma del navegador; después, el que eligió la persona.
function idiomaInicial() {
  try {
    const guardado = localStorage.getItem(CLAVE_IDIOMA);
    if (guardado === 'es' || guardado === 'en') return guardado === 'en';
  } catch (error) { /* sin almacenamiento: se sigue con el del navegador */ }
  return !(navigator.language || 'es').toLowerCase().startsWith('es');
}

function guardarIdioma() {
  try {
    localStorage.setItem(CLAVE_IDIOMA, enIngles ? 'en' : 'es');
  } catch (error) { /* no pasa nada si no se puede guardar */ }
}

// Devuelve el texto del par [español, inglés] que toca.
const t = par => par[enIngles ? 1 : 0];

// ---------- Versiones y descargas ----------

// Datos de descargas/versiones.js para un producto. Si faltara ese archivo,
// el sitio sigue funcionando: sin número de versión y con la descarga pendiente.
const SIN_DATOS = { version: '', archivo: '', fecha: '', peso: '', sha256: '', novedades: ['', ''] };
const datosVersion = p =>
  Object.assign({}, SIN_DATOS, typeof versiones === 'undefined' ? null : versiones[p.id]);

const textoVersion = p => (datosVersion(p).version ? 'v' + datosVersion(p).version : '');

// '2026-12-13' → «13 de diciembre de 2026» o «December 13, 2026».
function fechaLegible(fecha) {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha);
  if (!partes) return fecha;
  const dia = new Date(Number(partes[1]), Number(partes[2]) - 1, Number(partes[3]));
  return dia.toLocaleDateString(enIngles ? 'en-US' : 'es', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ---------- Iconos ----------

const trazos = {
  flecha: 'M3 12H21M14 5L21 12 14 19',
  menu: 'M2 6H22M2 12H22M2 18H22',
  globo: 'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M2 12H22M12 2Q4 12 12 22Q20 12 12 2',
  voz: 'M2 10v4M6 6v12M10 2v20M14 8v8M18 5v14M22 10v4',
  pantalla: 'M4 4H20Q22 4 22 6V16Q22 18 20 18H4Q2 18 2 16V6Q2 4 4 4M8 21H16',
  descarga: 'M12 2V16M6 10L12 16L18 10M3 16V20Q3 22 5 22H19Q21 22 21 20V16',
  escudo: 'M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6ZM8 12L11 15L16 9',
  sinAnuncios: 'M3 3L21 21M7 7L3 9V15H7L10 20H13L11 15M11 6L19 3V14M22 8V12',
  hoja: 'M3 21L16 8M7 17Q0 7 21 3Q20 24 7 17',
  mensaje: 'M2 3H22V18H10L5 22V18H2ZM7 9H17M7 13H13',
  computadora: 'M2 3H22V17H2ZM12 17V21M7 21H17',
  televisor: 'M2 5H22V19H2ZM8 22H16M9 2L12 5L15 2',
  radio: 'M2 6H22V18H2ZM6 10H12M6 14H10M20 12A3 3 0 1 1 14 12A3 3 0 1 1 20 12',
  deshacer: 'M3 4V10H9M3 10A9 9 0 1 1 5 18'
};

const icono = nombre =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${trazos[nombre]}"/></svg>`;

// ---------- Piezas que se repiten ----------

const $ = selector => document.querySelector(selector);

const logo = () => `
  <a class="brand" href="#" aria-label="${t(textos.logoInicio)}">
    <img src="assets/orion.svg" alt="">
    <span>Proyecto <b>Orion</b></span>
  </a>`;

const seccion = (id, titulo, cuerpo) => `
  <section id="${id}">
    <h2>${titulo}</h2>
    ${cuerpo}
  </section>`;

const desplegable = (titulo, texto) => `
  <details>
    <summary>${titulo}</summary>
    <p>${texto}</p>
  </details>`;

// ---------- Cabecera y pie ----------

function cabecera() {
  const enlaces = [
    ['productos', textos.menuAplicaciones],
    ['privacidad', textos.menuPrivacidad],
    ['ayuda', textos.menuAyuda],
    ['acerca', textos.menuAcerca]
  ];
  return `
    ${logo()}
    <nav id="menu">
      ${enlaces.map(([id, texto]) => `<a href="#${id}">${t(texto)}</a>`).join('')}
    </nav>
    <button class="lang" data-accion="idioma" lang="${enIngles ? 'es' : 'en'}">
      ${icono('globo')}${t(textos.otroIdioma)}
    </button>
    <button class="menu" data-accion="menu" aria-label="${t(textos.botonMenu)}" aria-expanded="false" aria-controls="menu">
      ${icono('menu')}
    </button>`;
}

function pie() {
  return `
    ${logo()}
    <small>© 2026 · ${t(textos.firma)}</small>
    <nav class="foot-links">
      <a href="#privacidad">${t(textos.piePrivacidad)}</a>
      <a href="mailto:${textos.correo}">${t(textos.pieContacto)}</a>
    </nav>`;
}

// ---------- Secciones ----------

function portada() {
  return `
    <div class="hero">
      <img class="scene" src="assets/orion.webp" alt="">
      <div class="copy">
        <h1>${t(textos.titulo)}<br><em>${t(textos.segundaLinea)}</em></h1>
        <p>${t(textos.introduccion)}</p>
        <a class="cta" href="#productos">${t(textos.boton)}${icono('flecha')}</a>
      </div>
    </div>`;
}

function franjaVentajas() {
  return `
    <div class="benefits">
      ${ventajas.map(v => `<div>${icono(v.icono)}${t(v.texto)}</div>`).join('')}
    </div>`;
}

function seccionProductos() {
  const tarjetas = productos.map((p, i) => `
    <article class="card" style="--c:${p.color}">
      <div class="row">
        <div class="icon">${icono(p.icono)}</div>
        <small>${t(p.equipo)}</small>
      </div>
      <h3>${p.nombre}</h3>
      <p>${t(p.resumen)}</p>
      <button data-ver="${i}">${t(textos.conocerMas)}${icono('flecha')}</button>
    </article>`).join('');
  const titulo = `<span class="eyebrow">${t(textos.productosAntetitulo)}</span>${t(textos.productosTitulo)}`;
  return seccion('productos', titulo, `<div class="grid">${tarjetas}</div>`);
}

function seccionPlataformas() {
  const tarjetas = plataformas.map(p => `
    <div class="platform">
      ${icono(p.icono)}
      <div>
        <strong>${t(p.nombre)}</strong>
        <small>${p.producto}</small>
      </div>
    </div>`).join('');
  return seccion('plataformas', t(textos.plataformasTitulo), `<div class="platforms">${tarjetas}</div>`);
}

function seccionRazones() {
  const tarjetas = razones.map(r => `
    <div class="reason">
      ${icono(r.icono)}
      <h3>${t(r.titulo)}</h3>
      <p>${t(r.texto)}</p>
    </div>`).join('');
  return seccion('porque', t(textos.razonesTitulo), `<div class="reasons">${tarjetas}</div>`);
}

function seccionVista() {
  return seccion('vista', t(textos.vistaTitulo), '<div class="tabs"></div><div class="panel"></div>');
}

function seccionPrivacidad() {
  const puntos = productos.map(p => desplegable(p.nombre, t(p.privacidad))).join('');
  return seccion('privacidad', t(textos.privacidadTitulo), puntos + politicaCompleta());
}

// La política completa (js/politica.js), plegada bajo los tres resúmenes.
function politicaCompleta() {
  if (typeof politica === 'undefined') return '';
  const estado = politica.vigencia
    ? `<p><small>${t(politica.vigenteDesde)} ${fechaLegible(politica.vigencia)}</small></p>`
    : `<p class="notice">${t(politica.avisoBorrador)}</p>`;
  const secciones = politica.secciones.map(s => `
    <h3>${t(s.titulo)}</h3>
    ${s.puntos.length === 1
      ? `<p>${t(s.puntos[0])}</p>`
      : `<ul>${s.puntos.map(punto => `<li>${t(punto)}</li>`).join('')}</ul>`}`).join('');
  return `
    <details id="politica" class="policy">
      <summary>${t(politica.titulo)}</summary>
      ${estado}
      <p>${t(politica.entrada)}</p>
      ${secciones}
      <p>DEGECOMP · Sangolquí, Ecuador · <a class="inline" href="mailto:${textos.correo}">${textos.correo}</a></p>
    </details>`;
}

function seccionAyuda() {
  const lista = productos.map(p => `${p.nombre} ${textoVersion(p)}`.trim()).join(' · ');
  const respuestas = preguntas.map(p => desplegable(t(p.pregunta), t(p.respuesta))).join('');
  return seccion('ayuda', t(textos.ayudaTitulo), `<p>${lista}</p>${respuestas}${guiasInstalacion()}`);
}

// Guías de instalación (js/guias.js), una plegada por programa.
function guiasInstalacion() {
  if (typeof guias === 'undefined') return '';
  const hayDescargas = productos.some(p => datosVersion(p).archivo);
  const lista = guias.map(g => {
    const p = productos.find(producto => producto.id === g.producto);
    if (!p) return '';
    return `
      <details class="guide">
        <summary>${t(guiasTextos.comoInstalar)} ${p.nombre}</summary>
        <p>${t(g.necesitas)}</p>
        <ol>${g.pasos.map(paso => `<li>${t(paso)}</li>`).join('')}</ol>
        <h4>${t(guiasTextos.tenEnCuenta)}</h4>
        <ul>${g.notas.map(nota => `<li>${t(nota)}</li>`).join('')}</ul>
      </details>`;
  }).join('');
  return `
    <h3 id="guias" class="subtitle">${t(guiasTextos.titulo)}</h3>
    ${hayDescargas ? '' : `<p class="notice">${t(guiasTextos.aviso)}</p>`}
    ${lista}`;
}

function seccionAcerca() {
  return seccion('acerca', t(textos.acercaTitulo),
    `<p>${t(textos.acercaTexto)}</p>
     <p>${t(textos.contacto)} <a class="inline" href="mailto:${textos.correo}">${textos.correo}</a>.</p>`);
}

// ---------- «Así se ve Orion»: pestañas y capturas ----------

let productoVisible = 0;

// Capturas reales de los programas, en el mismo orden que `productos`.
// Los textos que las describen están en `capturas`, dentro de contenido.js.
const archivosCaptura = [
  { archivo: 'assets/captura-asistente.webp', ancho: 1280, alto: 728 },
  { archivo: 'assets/captura-launcher.webp', ancho: 1280, alto: 752 },
  { archivo: 'assets/captura-odm.webp', ancho: 1016, alto: 719 }
];

function mostrarProducto(i) {
  productoVisible = i;
  const p = productos[i];
  const d = datosVersion(p);
  const novedades = t(d.novedades);
  const datosArchivo = [d.peso, fechaLegible(d.fecha)].filter(Boolean).join(' · ');
  const descarga = d.archivo
    ? `<a href="${/^https?:/.test(d.archivo) ? d.archivo : 'descargas/' + d.archivo}" download>${t(textos.descargar)} ${p.nombre} ${textoVersion(p)}${icono('descarga')}</a>
       ${datosArchivo ? `<small class="file-data">${datosArchivo}</small>` : ''}
       ${d.sha256 ? `<small class="file-data hash">${t(textos.huella)} ${d.sha256}</small>` : ''}`
    : `<a href="#ayuda">${t(textos.descargaPendiente)}${icono('flecha')}</a>`;
  $('.tabs').innerHTML = productos.map((otro, j) =>
    `<button class="tab" data-pestana="${j}" aria-pressed="${i === j}">${otro.nombre}</button>`).join('');
  $('.panel').innerHTML = `
    <div>
      <img class="shot" src="${archivosCaptura[i].archivo}" width="${archivosCaptura[i].ancho}" height="${archivosCaptura[i].alto}" alt="${t(capturas[i].descripcion)}" loading="lazy">
      <small>${t(capturas[i].pie)}</small>
    </div>
    <div>
      <small>${textoVersion(p)}</small>
      <h3>${p.nombre}</h3>
      <p>${t(p.detalle)}</p>
      ${novedades ? `<p><b>${t(textos.novedades)}</b> ${novedades}</p>` : ''}
      ${descarga}
    </div>`;
}

// ---------- Dibujar todo ----------

function dibujar() {
  document.documentElement.lang = enIngles ? 'en' : 'es';
  document.title = t(textos.tituloPagina);
  const descripcion = $('meta[name="description"]');
  if (descripcion) descripcion.content = t(textos.descripcionPagina);

  $('header').innerHTML = cabecera();
  $('main').innerHTML =
    portada() +
    franjaVentajas() +
    seccionProductos() +
    seccionPlataformas() +
    seccionRazones() +
    seccionVista() +
    seccionPrivacidad() +
    seccionAyuda() +
    seccionAcerca();
  $('footer').innerHTML = pie();
  mostrarProducto(productoVisible);
}

// ---------- Clics ----------

function cerrarMenu() {
  $('#menu').classList.remove('open');
  $('.menu').setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', evento => {
  const tocado = evento.target.closest('[data-accion], [data-ver], [data-pestana], #menu a');
  if (!tocado) return;

  if (tocado.dataset.accion === 'idioma') {
    // Si la política estaba abierta, sigue abierta al cambiar de idioma.
    const politicaAbierta = $('#politica') && $('#politica').open;
    enIngles = !enIngles;
    guardarIdioma();
    dibujar();
    if (politicaAbierta) $('#politica').open = true;
    $('.lang').focus();
  } else if (tocado.dataset.accion === 'menu') {
    const abierto = $('#menu').classList.toggle('open');
    tocado.setAttribute('aria-expanded', abierto);
  } else if (tocado.dataset.ver) {
    // «Conocer más»: abre la pestaña del producto y baja hasta ella.
    mostrarProducto(Number(tocado.dataset.ver));
    $('#vista').scrollIntoView();
    $('.tab[aria-pressed=true]').focus({ preventScroll: true });
  } else if (tocado.dataset.pestana) {
    mostrarProducto(Number(tocado.dataset.pestana));
    $('.tab[aria-pressed=true]').focus();
  } else {
    cerrarMenu();
  }
});

dibujar();
