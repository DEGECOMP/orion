// Política de privacidad de Proyecto Orion.
// Cada texto es un par: primero español, luego inglés.
//
// Revisada por el dueño y fechada el 26 de diciembre de 2026. Sigue faltando:
//   - que el dueño la revise, y a ser posible alguien que conozca la ley;
//   - si el sitio se publica otro día, poner ese día en «vigencia»;
//   - revisar el inglés.
// La copia de trabajo, con las notas de dónde sale cada afirmación, está en
// contexto\borrador-politica-privacidad.md.

const politica = {
  titulo: ['Política de privacidad completa', 'Full privacy policy'],

  // Día en que entra en vigor, como año-mes-día: '2027-01-15'. Vacío = borrador.
  vigencia: '2026-12-26',
  vigenteDesde: ['Vigente desde el', 'Effective'],
  avisoBorrador: [
    'Borrador en revisión. Todavía no es la versión definitiva.',
    'Draft under review. This is not the final version yet.'
  ],

  entrada: [
    'Proyecto Orion es un producto de DEGECOMP, de Sangolquí, Ecuador. Esta política explica, en palabras sencillas, qué datos usan nuestros programas y este sitio.',
    'Proyecto Orion is a product of DEGECOMP, based in Sangolquí, Ecuador. This policy explains, in plain language, what data our apps and this website use.'
  ],

  secciones: [
    {
      titulo: ['En resumen', 'In short'],
      puntos: [
        ['No pedimos que crees una cuenta.', 'We don’t ask you to create an account.'],
        ['No mostramos publicidad.', 'We don’t show ads.'],
        ['No vendemos ni compartimos datos, porque no los recogemos.', 'We don’t sell or share data, because we don’t collect it.'],
        ['Lo que haces con los programas se queda en tu equipo.', 'What you do with the apps stays on your device.']
      ]
    },
    {
      titulo: ['1. Orion Asistente (radio Android del auto)', '1. Orion Asistente (Android car stereo)'],
      puntos: [
        [
          '<b>No se conecta a Internet.</b> El programa ni siquiera pide ese permiso.',
          '<b>It does not connect to the internet.</b> The app doesn’t even request that permission.'
        ],
        [
          '<b>Tu voz.</b> De fábrica, el micrófono se enciende solo cuando tocas el círculo. Si activas la escucha automática en Ajustes, queda atento a la palabra «Orión» hasta que la apagues. En los dos casos, lo que dices se entiende dentro de la radio y no se guarda ni se envía.',
          '<b>Your voice.</b> By default, the microphone turns on only when you tap the circle. If you turn on automatic listening in Settings, it waits for the word “Orión” until you turn it off. Either way, what you say is recognized on the stereo itself and is neither stored nor sent anywhere.'
        ],
        [
          '<b>Llamadas.</b> Muestra las llamadas del teléfono conectado por Bluetooth para que puedas contestar o colgar. Su registro interno no guarda números de teléfono.',
          '<b>Calls.</b> It shows calls from the phone connected over Bluetooth so you can answer or hang up. Its internal log does not store phone numbers.'
        ],
        [
          '<b>Música y archivos.</b> Lee la música de tu memoria USB para reproducirla. No la copia ni la envía.',
          '<b>Music and files.</b> It reads the music on your USB drive in order to play it. It does not copy or send it.'
        ],
        [
          '<b>Registro de funcionamiento.</b> Guarda en la propia radio una lista de eventos técnicos para encontrar fallos. Si pides un análisis del equipo, se guarda en tu memoria USB y solo tú decides si lo compartes.',
          '<b>Activity log.</b> It keeps a list of technical events on the stereo to help find faults. If you ask for a device report, it is saved to your USB drive and only you decide whether to share it.'
        ]
      ]
    },
    {
      titulo: ['2. Orion Launcher (Android TV)', '2. Orion Launcher (Android TV)'],
      puntos: [
        [
          '<b>Pronóstico del tiempo.</b> Lo pide por Internet al servicio Open-Meteo y no usa la ubicación de tu televisor. Como en cualquier conexión, ese servicio recibe la dirección IP desde la que se conecta el televisor. Nosotros no recibimos nada.',
          '<b>Weather forecast.</b> It is requested online from the Open-Meteo service and does not use your TV’s location. As with any connection, that service receives the IP address your TV connects from. We receive nothing.'
        ],
        [
          '<b>Imágenes de «Seguir viendo».</b> Las miniaturas de los vídeos se descargan de la dirección que publica cada aplicación de vídeo, que recibe la dirección IP del televisor. Es la única otra cosa para la que usa Internet.',
          '<b>“Continue watching” pictures.</b> Video thumbnails are downloaded from the address each video app publishes, which receives your TV’s IP address. This is the only other thing it goes online for.'
        ],
        [
          '<b>Alexa.</b> El enlace con Alexa funciona dentro de la red de tu casa, sin cuentas y sin pasar por servidores nuestros.',
          '<b>Alexa.</b> The Alexa link works inside your home network, with no accounts and without going through our servers.'
        ],
        [
          '<b>Tus aplicaciones y «Seguir viendo».</b> La lista de tus aplicaciones, tus favoritas y lo que estabas viendo se leen en el televisor para mostrarlos en pantalla. No salen de él.',
          '<b>Your apps and “Continue watching”.</b> Your app list, your favorites and what you were watching are read on the TV to show them on screen. They never leave it.'
        ]
      ]
    },
    {
      titulo: ['3. ODM — Orion Download Manager (Windows)', '3. ODM — Orion Download Manager (Windows)'],
      puntos: [
        [
          '<b>Solo se conecta a las direcciones que tú le das</b> para descargar tus archivos. Esos sitios reciben tu dirección IP, igual que si los abrieras en el navegador.',
          '<b>It only connects to the addresses you give it</b> to download your files. Those sites receive your IP address, just as they would if you opened them in a browser.'
        ],
        [
          '<b>Lista de descargas y ajustes.</b> Se guardan en tu computadora.',
          '<b>Download list and settings.</b> They are stored on your computer.'
        ],
        [
          '<b>Extensión para Edge y Chrome.</b> Le pasa a ODM las descargas que inicias en el navegador. Solo se comunica con ODM dentro de tu propia computadora. No envía tu historial a nadie.',
          '<b>Edge and Chrome extension.</b> It hands ODM the downloads you start in the browser. It only talks to ODM on your own computer. It does not send your history to anyone.'
        ],
        [
          '<b>No envía estadísticas de uso</b> ni informes a DEGECOMP.',
          '<b>It does not send usage statistics</b> or reports to DEGECOMP.'
        ]
      ]
    },
    {
      titulo: ['4. Este sitio web', '4. This website'],
      puntos: [
        [
          '<b>Sin cookies de publicidad ni rastreadores.</b> Al abrir el sitio no se carga nada de otras empresas.',
          '<b>No advertising cookies or trackers.</b> Opening the site loads nothing from other companies.'
        ],
        [
          '<b>Idioma.</b> Si cambias de idioma, tu navegador recuerda la elección. Ese dato se queda en tu navegador.',
          '<b>Language.</b> If you switch language, your browser remembers the choice. That stays in your browser.'
        ],
        [
          '<b>Alojamiento y descargas.</b> El sitio y los instaladores están alojados en GitHub. Como cualquier servicio de alojamiento, GitHub recibe datos técnicos de cada visita y de cada descarga, como la dirección IP y la fecha. Nosotros no te pedimos ningún dato para descargar.',
          '<b>Hosting and downloads.</b> The site and the installers are hosted on GitHub. Like any hosting service, GitHub receives technical details of each visit and download, such as IP address and date. We don’t ask for any information to download.'
        ]
      ]
    },
    {
      titulo: ['5. Si nos escribes', '5. If you write to us'],
      puntos: [
        [
          'Si nos escribes a soporte@degecomp.com, usamos tu correo y lo que nos cuentes solo para responderte. No lo usamos para enviarte publicidad ni lo compartimos.',
          'If you write to soporte@degecomp.com, we use your email address and what you tell us only to reply. We don’t use it to send you advertising and we don’t share it.'
        ]
      ]
    },
    {
      titulo: ['6. Menores de edad', '6. Children'],
      puntos: [
        [
          'Los programas son para todo público y no recogen datos personales de nadie, tampoco de menores.',
          'The apps are for everyone and collect no personal data from anyone, children included.'
        ]
      ]
    },
    {
      titulo: ['7. Tus derechos', '7. Your rights'],
      puntos: [
        [
          'Puedes preguntarnos qué datos tuyos tenemos y pedir que los corrijamos o los borremos. En la práctica, lo único que podemos tener son los correos que nos hayas enviado. Escríbenos a soporte@degecomp.com.',
          'You can ask us what data we hold about you and ask us to correct or delete it. In practice, the only thing we may hold is the emails you have sent us. Write to soporte@degecomp.com.'
        ]
      ]
    },
    {
      titulo: ['8. Cambios', '8. Changes'],
      puntos: [
        [
          'Si un programa empieza a usar algún dato nuevo, lo diremos aquí antes de publicarlo y cambiaremos la fecha de vigencia.',
          'If an app starts using any new data, we will say so here before releasing it and update the effective date.'
        ]
      ]
    }
  ]
};
