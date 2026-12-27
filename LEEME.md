# Proyecto Orion · Sitio web

## Abrir en Windows

1. Abre la carpeta Proyecto-Orion.
2. Haz doble clic en index.html para verlo en Firefox, Chrome o Edge. No requiere conexión ni instalar programas.
3. Para editarlo, abre la carpeta completa en Visual Studio Code. Guarda los cambios y actualiza el navegador con Ctrl + F5.

## Cambiar textos

Todos los textos están en js/contenido.js. Cada texto es un par: primero español, luego inglés. Mantén las comillas. La etiqueta <br> indica un salto de línea.

- productos: nombre, color y textos de cada programa. La versión no está aquí: está en descargas/versiones.js.
- ventajas: la franja bajo la portada.
- plataformas: «Orion en tus dispositivos». Solo van los equipos donde ya funciona un producto.
- razones: «¿Por qué Orion?».
- preguntas: «Ayuda y versiones».
- textos: todo lo demás (portada, menú, títulos de sección, pie). El titular está en titulo y segundaLinea.

Si cambias el titular, la introducción, las frases de los productos o el texto de «Acerca de», repite el cambio en index.html: lleva un resumen en español para buscadores y para quien no tenga JavaScript.

## Activar una descarga

Todo se hace en un solo archivo: descargas/versiones.js. Arriba tiene las instrucciones.

1. Copia el instalador a la carpeta descargas.
2. En descargas/versiones.js, en el programa, cambia version y escribe el nombre del instalador en archivo. Ejemplo: archivo: 'orion-launcher.apk'. Si quieres, añade fecha, peso, sha256 y novedades.
3. El sitio cambia solo: el número de versión en todas partes y el botón de «Así se ve Orion», que pasa de «Descarga pendiente» a «Descargar».
4. La primera vez, cambia la respuesta de «¿Cómo los instalo?» en preguntas (js/contenido.js), que hoy dice que no están publicados.

Para cambiar solo el número de versión, sin descarga, basta con el paso 2 dejando archivo vacío.

## Archivos

- index.html: datos para buscadores y para compartir el enlace, y el resumen en español.
- descargas/versiones.js: versión y descarga de cada programa. Es el único lugar donde se cambian.
- js/contenido.js: los textos.
- assets/captura-*.webp: capturas reales de los tres programas para «Así se ve Orion». Sus textos están en `capturas`, en js/contenido.js. Para cambiar una, reemplazar el archivo y, si cambia de tamaño, ajustar ancho y alto en `archivosCaptura` (js/app.js).
- js/guias.js: las guías de instalación de «Ayuda y versiones», una por programa. Hay que revisarlas instalando de verdad antes de publicar.
- js/politica.js: la política de privacidad completa. Mientras vigencia esté vacía, el sitio la muestra con el aviso «Borrador en revisión»; al escribir la fecha, el aviso cambia por «Vigente desde…».
- js/app.js: dibuja el sitio, con una función por sección. También guarda el idioma elegido. Para agregar un producto, añade su bloque en productos y su captura en capturas (contenido.js), y el archivo de la captura en archivosCaptura (app.js).
- css/base.css: estructura y adaptación a pantallas pequeñas. Sin colores.
- css/tema.css: colores. Empieza aquí para cambiar la paleta.
- assets/orion.svg: logotipo.
- assets/orion.webp: imagen de portada.
- assets/manrope.woff2: la letra del sitio (Manrope). Es libre; su licencia está en assets/manrope-licencia.txt y debe acompañarla siempre.

## Antes de publicar

- El sitio irá en https://orion.degecomp.com/, alojado en GitHub (GitHub Pages). Esa dirección ya está en index.html (canonical, og:url y og:image).
- El archivo CNAME le dice a GitHub qué dirección usar, y .nojekyll le pide publicar los archivos tal cual. No borrarlos.
- En el panel del dominio degecomp.com hay que crear el subdominio orion apuntando a GitHub (un registro CNAME hacia la dirección que dé GitHub).
- A GitHub se sube solo el contenido de esta carpeta. Nunca el código de los programas.
- assets/orion-compartir.jpg es la imagen que se ve al compartir el enlace (1200 × 630). Sale de la portada; si cambia la portada, hay que volver a hacerla.
- 404.html es la página que GitHub muestra cuando la dirección no existe. En la vista local no se ve: el servidor de prueba muestra su propio error.
- robots.txt y sitemap.xml son para los buscadores. Llevan la dirección orion.degecomp.com.
- Las vistas de los programas ya son capturas reales (tomadas en emulador). Faltan los instaladores.
- La política de privacidad está revisada por el dueño y fechada (26 de diciembre de 2026). Si el sitio se publica otro día, cambiar la fecha en js/politica.js. No tiene revisión legal.

Para publicarlo en un alojamiento estático conserva index.html y las tres carpetas con sus rutas relativas.
