// Guías de instalación, una por programa. Salen en «Ayuda y versiones».
// Cada texto es un par: primero español, luego inglés.
// «producto» es el mismo id que en contenido.js y en descargas/versiones.js.
//
// Están escritas a partir de los README de los programas (diciembre de 2026).
// Revisarlas con el equipo delante antes de publicar los instaladores.

const guiasTextos = {
  titulo: ['Guías de instalación', 'Setup guides'],
  aviso: [
    'ODM ya se puede descargar. Los instaladores de Orion Asistente y Orion Launcher aún no están publicados; sus guías explican cómo será la instalación.',
    'ODM is available for download. The Orion Asistente and Orion Launcher installers are not published yet; their guides explain how setup will work.'
  ],
  comoInstalar: ['Cómo instalar', 'How to install'],
  tenEnCuenta: ['Ten en cuenta', 'Good to know']
};

const guias = [
  {
    producto: 'asistente',
    necesitas: [
      'Necesitas una radio de auto con Android 6 o superior y una memoria USB. Haz todo con el auto estacionado.',
      'You need a car stereo running Android 6 or later and a USB drive. Do all of this while parked.'
    ],
    pasos: [
      ['Copia el instalador (archivo .apk) a la memoria USB y conéctala a la radio.', 'Copy the installer (.apk file) to the USB drive and plug it into the stereo.'],
      ['En la radio, abre la aplicación de archivos y toca el instalador.', 'On the stereo, open the file manager app and tap the installer.'],
      ['Si la radio lo pide, permite instalar aplicaciones desde el gestor de archivos. Al terminar, vuelve a quitar ese permiso.', 'If asked, allow the file manager to install apps. Turn that permission off again when you finish.'],
      ['Abre Orion Asistente y acepta el permiso de micrófono. Sin él solo funcionan los botones.', 'Open Orion Asistente and accept the microphone permission. Without it only the buttons work.'],
      ['Acepta también «Mostrar sobre otras apps» y el permiso de almacenamiento, que hace falta para tocar la música de la memoria USB.', 'Also accept “Display over other apps” and the storage permission, which is needed to play music from the USB drive.'],
      ['Toca el círculo y di una orden, por ejemplo «sube el volumen». La primera vez tarda unos segundos en estar listo.', 'Tap the circle and say a command, for example “sube el volumen”. The first time it takes a few seconds to get ready.']
    ],
    notas: [
      ['Se ha probado en una sola radio. En otras, algunos botones pueden decir «no disponible».', 'It has been tested on one stereo only. On others, some buttons may say “no disponible”.'],
      ['El instalador pesa unos 67 MB porque lleva dentro el reconocimiento de voz.', 'The installer is about 67 MB because speech recognition is built in.'],
      ['Hacer que sea la pantalla principal de la radio requiere, por ahora, un paso con una computadora.', 'Making it the stereo’s main screen currently requires a step with a computer.'],
      ['Para quitarlo: Ajustes → Aplicaciones → Orion Asistente → Desinstalar.', 'To remove it: Settings → Apps → Orion Asistente → Uninstall.']
    ]
  },
  {
    producto: 'launcher',
    necesitas: [
      'Necesitas un televisor con Android TV y una memoria USB.',
      'You need an Android TV and a USB drive.'
    ],
    pasos: [
      ['Copia el instalador (archivo .apk) a la memoria USB y conéctala al televisor.', 'Copy the installer (.apk file) to the USB drive and plug it into the TV.'],
      ['En el televisor, abre una aplicación de archivos y elige el instalador.', 'On the TV, open a file manager app and select the installer.'],
      ['Si el televisor lo pide, permite instalar aplicaciones desde esa aplicación de archivos. Al terminar, vuelve a quitar ese permiso.', 'If asked, allow that file manager to install apps. Turn that permission off again when you finish.'],
      ['Abre Orion Launcher desde la lista de aplicaciones. Ya puedes usarlo como una aplicación más.', 'Open Orion Launcher from your app list. You can already use it like any other app.']
    ],
    notas: [
      ['Se ha probado en un solo televisor, con Android 9 y 2 GB de memoria.', 'It has been tested on one TV only, with Android 9 and 2 GB of memory.'],
      ['Para que aparezca al pulsar el botón de inicio del control hace falta, por ahora, un paso con una computadora. Así se hizo en el televisor de prueba.', 'Making it appear when you press the home button on the remote currently requires a step with a computer. That is how it was done on the test TV.'],
      ['La fila «Seguir viendo», el protector de pantalla y el cambio de un botón del control se activan, por ahora, desde una computadora.', 'The “Continue watching” row, the screen saver and remapping a remote button are currently turned on from a computer.'],
      ['Tu pantalla de inicio original no se borra. Para volver a ella, desinstala Orion Launcher desde Ajustes → Aplicaciones.', 'Your original home screen is not deleted. To go back to it, uninstall Orion Launcher from Settings → Apps.']
    ]
  },
  {
    producto: 'odm',
    necesitas: [
      'Necesitas una computadora con Windows.',
      'You need a Windows computer.'
    ],
    pasos: [
      ['Descarga el instalador desde esta página, ábrelo y sigue los pasos. Pesa unos 2 MB.', 'Download the installer from this page, open it and follow the steps. It is about 2 MB.'],
      ['Si Windows muestra «Windows protegió su PC», pulsa «Más información» y luego «Ejecutar de todas formas».', 'If Windows shows “Windows protected your PC”, click “More info” and then “Run anyway”.'],
      ['Abre ODM, pega la dirección de un archivo arriba y empieza la descarga.', 'Open ODM, paste a file address at the top and start the download.'],
      ['Si quieres, elige en los ajustes la carpeta de destino y activa «Ordenar por tipo».', 'If you like, pick the destination folder in settings and turn on “Ordenar por tipo”.'],
      ['Para la extensión del navegador: <a href="descargas/odm-extension-0.8.2.zip" download>descarga la extensión</a> y descomprímela en una carpeta que no vayas a borrar. Abre edge://extensions o chrome://extensions, activa «Modo de desarrollador», pulsa «Cargar descomprimida» y elige esa carpeta.', 'For the browser extension: <a href="descargas/odm-extension-0.8.2.zip" download>download the extension</a> and unzip it into a folder you will not delete. Open edge://extensions or chrome://extensions, turn on “Developer mode”, click “Load unpacked” and choose that folder.']
    ],
    notas: [
      ['El instalador todavía no lleva firma digital; por eso Windows muestra esa advertencia. Puedes comprobar el archivo con la huella SHA-256 que aparece junto a la descarga.', 'The installer is not digitally signed yet; that is why Windows shows that warning. You can check the file against the SHA-256 fingerprint shown next to the download.'],
      ['El instalador no incluye la extensión: se descarga aparte. Todavía no está en las tiendas de Edge ni de Chrome.', 'The installer does not include the extension: it is a separate download. It is not in the Edge or Chrome stores yet.'],
      ['Las descargas que exigen haber iniciado sesión en una página pueden fallar en ODM.', 'Downloads that require being signed in to a website may fail in ODM.'],
      ['Para quitarlo: Configuración de Windows → Aplicaciones → Orion Download Manager → Desinstalar. Tus archivos descargados siguen en su carpeta.', 'To remove it: Windows Settings → Apps → Orion Download Manager → Uninstall. Your downloaded files stay in their folder.']
    ]
  }
];
