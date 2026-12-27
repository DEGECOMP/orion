// Textos del sitio de Proyecto Orion.
// Cada texto es un par: primero español, luego inglés.
// Los nombres de producto no se traducen.

// Los tres productos, en el orden en que salen las tarjetas.
// La versión y la descarga de cada uno NO están aquí: están en
// descargas/versiones.js, y se enlazan por el «id».
const productos = [
  {
    id: 'asistente',
    nombre: 'Orion Asistente',
    color: '#007e91',
    icono: 'voz',
    equipo: ['Radio Android', 'Android car stereo'],
    resumen: [
      'Controla la radio de tu auto con la voz, incluso sin Internet.',
      'Control your stereo by voice, even offline.'
    ],
    detalle: [
      'Toca el círculo y di «siguiente» o «sube tres puntos de volumen». Alterna entre USB, Bluetooth y radio FM. Probado en una radio Android de auto.',
      'Tap the circle and say “siguiente” or “sube tres puntos de volumen”. Switch between USB, Bluetooth and FM. Tested on one Android car stereo.'
    ],
    privacidad: [
      'Tu voz se procesa dentro de la radio. De fábrica, el micrófono se enciende solo al tocar el círculo; si activas la escucha automática, queda atento a la palabra «Orión». El asistente no usa Internet ni guarda números de teléfono.',
      'Your voice is processed on the stereo itself. By default the microphone turns on only when you tap the circle; if you turn on automatic listening, it waits for the word “Orión”. No internet access or phone number logging.'
    ]
  },
  {
    id: 'launcher',
    nombre: 'Orion Launcher',
    color: '#6944bc',
    icono: 'pantalla',
    equipo: ['Android TV', 'Android TV'],
    resumen: [
      'Un inicio limpio y rápido con tus apps favoritas a la vista.',
      'A clean, fast home screen with your favorite apps in sight.'
    ],
    detalle: [
      'Elige tus favoritas, cambia de entrada HDMI y libera memoria. Probado en un televisor TCL con Android 9 y 2 GB de memoria.',
      'Pick favorites, switch HDMI inputs and free up memory. Tested on a TCL TV with Android 9 and 2 GB of memory.'
    ],
    privacidad: [
      'Solo usa Internet para el pronóstico del tiempo y para las imágenes de la fila «Seguir viendo». El enlace con Alexa usa la red local.',
      'It only goes online for the weather forecast and for the pictures in the “Continue watching” row. Alexa integration uses your local network.'
    ]
  },
  {
    id: 'odm',
    nombre: 'ODM',
    color: '#067963',
    icono: 'descarga',
    equipo: ['Windows', 'Windows'],
    resumen: [
      'Orion Download Manager organiza y acelera tus descargas.',
      'Orion Download Manager organizes and speeds up downloads.'
    ],
    detalle: [
      'Pausa, reanuda y programa descargas en Windows con hasta ocho conexiones por archivo. Instalador de 2 MB y extensión para Edge y Chrome.',
      'Pause, resume and schedule Windows downloads with up to eight connections per file. 2 MB installer and an Edge and Chrome extension.'
    ],
    privacidad: [
      'Se conecta a las direcciones que le das y organiza los archivos en tu computadora.',
      'Connects to addresses you provide and organizes files on your computer.'
    ]
  }
];

// Franja de ventajas bajo la portada.
const ventajas = [
  { icono: 'escudo', texto: ['Sin cuentas', 'No accounts'] },
  { icono: 'sinAnuncios', texto: ['Sin publicidad', 'Ad-free'] },
  { icono: 'hoja', texto: ['Para equipos modestos', 'Made for modest devices'] },
  { icono: 'mensaje', texto: ['En español', 'Spanish interface'] }
];

// «Orion en tus dispositivos». Solo equipos donde ya funciona un producto.
const plataformas = [
  { icono: 'computadora', nombre: ['PC con Windows', 'Windows PC'], producto: 'ODM' },
  { icono: 'televisor', nombre: ['Android TV', 'Android TV'], producto: 'Orion Launcher' },
  { icono: 'radio', nombre: ['Radio Android', 'Android car stereo'], producto: 'Orion Asistente' }
];

// «¿Por qué Orion?»
const razones = [
  {
    icono: 'computadora',
    titulo: ['Para tu equipo', 'For your devices'],
    texto: ['Funcionan en equipos con años de uso y poca memoria.', 'They run on older devices with little memory.']
  },
  {
    icono: 'hoja',
    titulo: ['Ligero', 'Lightweight'],
    texto: ['El instalador de Launcher pesa unos 50 KB.', 'The Launcher installer is about 50 KB.']
  },
  {
    icono: 'escudo',
    titulo: ['Privado', 'Private'],
    texto: ['Sin cuentas ni publicidad.', 'No accounts or ads.']
  },
  {
    icono: 'deshacer',
    titulo: ['Fácil de quitar', 'Easy to remove'],
    texto: ['Sin acceso root ni cambios irreversibles.', 'No root or permanent changes.']
  },
  {
    icono: 'mensaje',
    titulo: ['En español', 'Spanish'],
    texto: ['Interfaz y comandos de voz en español.', 'Spanish interface and voice commands.']
  }
];

// Preguntas de la sección «Ayuda y versiones».
const preguntas = [
  {
    pregunta: ['¿Cómo los instalo?', 'How do I install them?'],
    respuesta: [
      'Son versiones tempranas. ODM ya se puede descargar desde esta página, junto con su extensión. Los instaladores de Orion Asistente y Orion Launcher aún no están publicados y no hay fecha confirmada. Más abajo, en «Guías de instalación», están los pasos de cada programa.',
      'These are early versions. ODM and its extension can already be downloaded from this page. The Orion Asistente and Orion Launcher installers are not published yet, and no date is confirmed. Below, under the setup guides, you will find the steps for each app.'
    ]
  },
  {
    pregunta: ['¿Cuánto cuestan?', 'How much do they cost?'],
    respuesta: ['Los tres programas son gratuitos por ahora.', 'All three are currently free.']
  },
  {
    pregunta: ['¿En qué idiomas funcionan?', 'Which languages are supported?'],
    respuesta: [
      'Los programas y las órdenes de voz están disponibles solo en español.',
      'The apps and voice commands are currently Spanish only.'
    ]
  }
];

// El resto de textos, agrupados por la parte del sitio donde salen.
// Capturas de «Así se ve Orion», en el mismo orden que `productos`.
// `descripcion` es lo que oye quien no ve la imagen; `pie` va debajo.
const capturas = [
  {
    descripcion: [
      'Pantalla principal de Orion Asistente: un círculo central en espera, el estado de Bluetooth y Wi-Fi, y botones de Música, Radio, Navegar, Monitor y Ajustes.',
      'Orion Asistente main screen: a central circle on standby, Bluetooth and Wi-Fi status, and buttons for Music, Radio, Navigate, Monitor and Settings.'
    ],
    pie: [
      'Captura real de la versión 0.4, tomada en un emulador de Android. El programa está en español.',
      'Actual screenshot of version 0.4, taken on an Android emulator. The app is in Spanish.'
    ]
  },
  {
    descripcion: [
      'Pantalla de inicio de Orion Launcher: hora, fecha, pronóstico del tiempo de varios días y una barra con Inicio, Apps, Video, Música, Entradas, Fondo, Memoria y Ajustes.',
      'Orion Launcher home screen: time, date, a multi-day weather forecast and a bar with Home, Apps, Video, Music, Inputs, Wallpaper, Memory and Settings.'
    ],
    pie: [
      'Captura real de la versión 25, tomada en un emulador de Android. El programa está en español.',
      'Actual screenshot of version 25, taken on an Android emulator. The app is in Spanish.'
    ]
  },
  {
    descripcion: [
      'Ventana de ODM: una casilla para pegar la dirección, opciones de carpeta y velocidad, pestañas por tipo de archivo y una lista de descargas completadas.',
      'ODM window: a box to paste the address, folder and speed options, tabs by file type and a list of completed downloads.'
    ],
    pie: [
      'Captura real de la versión 0.8.1 en Windows, con archivos de muestra. El programa está en español.',
      'Actual screenshot of version 0.8.1 on Windows, with sample files. The app is in Spanish.'
    ]
  }
];

const textos = {
  // Pestaña del navegador y buscadores
  tituloPagina: [
    'Proyecto Orion · Apps que te simplifican el día',
    'Proyecto Orion · Apps that simplify your day'
  ],
  descripcionPagina: [
    'Apps gratuitas para la radio del auto, el televisor y tu computadora: Orion Asistente, Orion Launcher y ODM. Sin cuentas ni publicidad.',
    'Free apps for your car stereo, your TV and your computer: Orion Asistente, Orion Launcher and ODM. No accounts, no ads.'
  ],

  // Cabecera
  logoInicio: ['Proyecto Orion, ir al inicio', 'Proyecto Orion, back to top'],
  menuAplicaciones: ['Aplicaciones', 'Apps'],
  menuPrivacidad: ['Privacidad', 'Privacy'],
  menuAyuda: ['Ayuda', 'Help'],
  menuAcerca: ['Acerca de', 'About'],
  botonMenu: ['Menú', 'Menu'],
  // El botón de idioma muestra el idioma al que se cambia.
  otroIdioma: ['English', 'Español'],

  // Portada
  titulo: ['Apps que', 'Apps that'],
  segundaLinea: ['te simplifican <br>el día.', 'simplify <br>your day.'],
  introduccion: [
    'Apps gratuitas para la radio del auto, el televisor y tu computadora. Sin cuentas ni publicidad.',
    'Free apps for your car stereo, your TV and your computer. No accounts, no ads.'
  ],
  boton: ['Explorar aplicaciones', 'Explore apps'],

  // Productos
  productosAntetitulo: ['Aplicaciones de Orion', 'Orion apps'],
  productosTitulo: ['Nuestros tres primeros productos', 'Our first three products'],
  conocerMas: ['Conocer más', 'Learn more'],

  // Plataformas
  plataformasTitulo: ['Orion en tus dispositivos', 'Orion on your devices'],

  // Por qué Orion
  razonesTitulo: ['¿Por qué Orion?', 'Why Orion?'],

  // Así se ve Orion
  vistaTitulo: ['Así se ve Orion', 'Explore Orion'],
  descargar: ['Descargar', 'Download'],
  novedades: ['Novedades:', 'What’s new:'],
  huella: ['Huella SHA-256:', 'SHA-256 checksum:'],
  descargaPendiente: ['Descarga pendiente · Ver estado', 'Download pending · Check status'],

  // Privacidad
  privacidadTitulo: ['Privacidad en claro', 'Privacy in plain language'],
  // La política completa está en js/politica.js.

  // Ayuda
  ayudaTitulo: ['Ayuda y versiones', 'Help and versions'],

  // Acerca de
  acercaTitulo: ['Acerca de Proyecto Orion', 'About Proyecto Orion'],
  acercaTexto: [
    'Proyecto Orion es un producto de DEGECOMP. Creamos aplicaciones sencillas que resuelven tareas cotidianas. Por ejemplo, ODM puede iniciar tus descargas a la hora que elijas y ordenar los archivos por tipo. Nuestra meta es llevar esa misma sencillez a más dispositivos.',
    'Proyecto Orion is a product of DEGECOMP. We build simple apps for everyday tasks. For example, ODM can start downloads on your schedule and sort files by type. We aim to bring that same simplicity to more devices.'
  ],
  // El correo es el de DEGECOMP. Va antes de la dirección, que se añade sola.
  correo: 'soporte@degecomp.com',
  contacto: ['¿Dudas o comentarios? Escríbenos a', 'Questions or feedback? Write to us at'],

  // Pie
  firma: ['Un producto de DEGECOMP', 'A product of DEGECOMP'],
  piePrivacidad: ['Privacidad', 'Privacy'],
  pieContacto: ['Contacto', 'Contact']
};
