// Versiones y descargas de los programas de Orion.
// Es el ÚNICO lugar donde se cambia una versión o se activa una descarga.
// El sitio lo lee solo; no hay que tocar nada más.
//
// Para publicar una versión nueva de un programa:
//   1. Copia el instalador a esta misma carpeta (descargas).
//   2. Cambia aquí abajo los datos de ese programa.
//   3. Guarda y sube al servidor este archivo y el instalador.
//
// Qué es cada dato:
//   version    El número de versión, tal como lo muestra el programa.
//   archivo    El nombre del instalador en esta carpeta, por ejemplo 'orion-launcher.apk'.
//              Si el instalador está en otro lugar, va la dirección completa (https://...).
//              Vacío ('') = todavía sin descarga: el sitio muestra «Descarga pendiente».
//   fecha      Día de publicación, como año-mes-día: '2026-12-13'. Puede quedar vacío.
//   peso       Tamaño para mostrar, por ejemplo '2 MB'. Puede quedar vacío.
//   sha256     Huella del instalador, para quien quiera comprobarlo. Puede quedar vacío.
//   novedades  Qué cambió, en una frase: primero español, luego inglés. Puede quedar vacío.

const versiones = {
  asistente: {
    version: '0.4',
    archivo: '',
    fecha: '',
    peso: '',
    sha256: '',
    novedades: ['', '']
  },
  launcher: {
    version: '25',
    archivo: '',
    fecha: '',
    peso: '',
    sha256: '',
    novedades: ['', '']
  },
  odm: {
    version: '0.8.1',
    archivo: '',
    fecha: '',
    peso: '',
    sha256: '',
    novedades: ['', '']
  }
};
