# STEP-UP
## INTEGRANTES DEL GRUPO
  - **Raúl Cabezas Vallecillo** 
    - r.cabezas.2025@alumnos.urjc.es 
    - Nombre Usuario: Raul-Bucle-Infinito
  - **Sergio García García**
    - s.garciaga.2025@alumnos.urjc.es
    - Nombre Usuario: SergioGarciiaa
  - **Alejandro Rodado López de la Reina**
    - a.rodado.2025@alumnos.urjc.es
    - Nombre Usuario: AlejandroRodado

## HERRAMIENTA DE ORGANIZACIÓN (Trello)
Link: https://trello.com/b/QeTs9v9o/step-up-web

## FUNCIONALIDAD
- Entidades:
    - **Entidad Principal: Zapatilla**
        - Id_Zapatilla
        - Name
        - Brand
        - Price
        - Size
        - Colour
        - Sport
        - Description
        - Stock
        - Photo (cada una tendrá su foto principal y después se incluirán mas fotos de distintas vistas).    

    - **Entidad Secundaria: Reseña**
        - Text
        - Rating
        - User
        - Date
     
[📊 Inventario de zapatillas](https://urjc-my.sharepoint.com/:x:/g/personal/a_rodado_2025_alumnos_urjc_es/IQBJ9jFyPAADR5sfNATojpUjAY3aylIGvh9wK7SKImZvZDo?e=rH6fZ4)


## BUSCADOR, FILTRADO o CATEGORIZACIÓN
Se incluirá un Buscador de modelo único para la entidad principal, pudiendo filtrar la búsqueda en función de los atributos que categorizan el producto como la marca, el precio o el deporte.


## Práctica 1

### Capturas de pantalla

#### Página principal
![Página principal (Vista 1)](capturaspantallaP1/PP1.png)
![Página principal (Vista 2)](capturaspantallaP1/PP2.png)
![Página principal (Vista 3)](capturaspantallaP1/PP3.png)

#### Página de detalle
![Página de detalle (Vista 1)](capturaspantallaP1/PPR1.png)
![Página de detalle (Vista 2)](capturaspantallaP1/PPR2.png)
![Página de detalle (Vista 3)](capturaspantallaP1/PPR3.png)

#### Página de nuevo elemento
![Formulario de nueva zapatilla](capturaspantallaP1/F1.png)

### Participación de los integrantes

#### Raúl Cabezas Vallecillo
En primer lugar, eliminé el botón del carrito que no resultaba necesario para los requisitos de la práctica. Añadí un cuadro de búsqueda en la parte de la cabecera, incluyendo un campo de texto y un botón con un icono de lupa para buscar, que incorporé utilizando boostrap icons.
También desarrollé la pagina de detalle de una de las zapatillas, que al principio sólo incluía imagen, descripción, nombre de la zapatilla, botón de "ver reseñas" y botón de volver a la página principal, pero que más adelante mejoré para añadir stock, id, color, etc; con el objetivo de que cuadrara con el formulario que hizo mi compañero Alejandro de "añadir zapatilla", ya que ambos debían tener los mismos datos. También añadí dos botones de edición y borrado del producto.
También hice la página completa de reseñas, donde se pueden apreciar tres reseñas "falsas" cuyo objetivo es demostrar la forma que tendrán en un futuro cuando realmente las implementemos, con celdas para cada usuario, que incluyen la valoración del usuario con estrellas (que actualmente son texto, no son reales), nombre del usuario, fecha y comentario acerca del producto, tal como se prometió en la entidad secundaria. Más adelante, añadí un formulario completo para que el usuario pudiera añadir sus propias reseñas; pudiendo (y debiendo) añadir el nombre de usuario, fecha, valoración y descripción, con los atributos que consideré más adecuados para rellenar los campos adecuadamente. Finalmente eliminé el botón de reseñas para unirlas a la pagina de detalle, como exigía la rúbrica.
Hay otros commits que hice solucionando errores importantes que la rúbrica que la práctica exigía, por ejemplo, añadir la cabecera y pie de página a la pagina de producto y nuevo producto, corregir un error que cometí con el menú desplegable y el símbolo de la lupa al hacer dicha acción, o corregir la columna con los datos de la zapatilla en la que había un espacio innecesario entre el color y el id.
Por último, cabe mencionar que todo el código que escribí fue debidamente comentado en inglés para su mejor comprensión y todo el código está en dicho idioma(excepto las palabras que vayan a ser visibles para el usuario en la web, lo que resulta evidente), lo que fue posible en parte gracias a la herramienta: Traductor de Google.

**5 commits más significativos:**
- [Barra de búsqueda](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/dc4173cf83f21be86e78bada836b66ba57ec4458)
- [Desarrollo de página de detalle del producto](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/ae9d9f885d888199877e43132f87c551ed230fad)
- [Mejora del producto que incluía marca, precio y tallas](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/2d6db360cc3234c55d379b73c30a4cd2013b6f01)
- [Página de producto casi definitiva y pagina de reseñas al completo](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/860d4daa0ac58d08beaafe42a843491e4c5b3eab)
- [Corrección de error importante tras añadir cabecera y pie de página que impedía que el menú desplegable y la lupa aparecieran](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/2e2048a127c0a386d13ffe1a5c4692800e30f853)

**5 ficheros en los que más ha participado:**
- [producto.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/producto.html)
- [index.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/index.html)
- [newProduct.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/newProduct.html)
- [README.md](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/README.md)
#### Sergio García García

Lo primero que hice fue poner un filtrado para las zapatillas de distintos tipo (Fútbol, Baloncesto y Running), y quitar un boton que no nos hacia falta.
Luego, como la rúbrica nos pedía que la pagina tenia que tener solo 3 articulos por línea para pantallas grandes.
Yo fui el que editó el botón de cada zapatilla para que tuviera el borde redondo, el hover, y asi se viera vas estilizado y bonito.
Luego cuando ya estaba editado el boton (div) de las zapatillas añadí todas las zapatillas que teniamos (minimo 9).
También hice otros commits arreglando cosas o poniendo cosas muy sútiles, que no tenían tanta importancia como otros mas grandes.

**5 commits más significativos:**
- [Todas las Zapatillas](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/c41b5e759fd59ff87b2cbfe30e0d855727465b06)
- [Hover de las Zapatillas](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/494c4df83b871e764be9cbc24aaf69372139a189)
- [Boton Zapatilla(div)](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/3fec68a9ebc06ec37d6c17be25496a2b1998a100)
- [Poner 3 articulos fila](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/5c8166dea2b112fb4bc352383bffc9ab778e7656)
- [Filtro Zapatillas, y quitar about](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/e31dc402b013707c92ff1c0bba6c0547cabb6ad8)

**Ficheros en los que más ha participado:**
- [index.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/index.html)
- [personalized.css](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/css/personalized.css)
- [README.md](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/README.md)
- [producto.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/producto.html)
  

#### Alejandro Rodado López de la Reina

En términos generales me he encargado de la distribución de tareas y labores de organización, como el desarrollo del mural en Trello o el esqueleto del excel del inventario de productos, y de desarrollar mi parte correspondiente en la propia web. Esto se ve en el historial de commits con la aplicación del templeate seleccionado principalmente.
Después di forma a un .css personalized para los botones y tarjetas de producto que trabaja sobre el propio fichero css que nos venía con la plantilla de bootstrap para así poder mantener el estilo de nuestra propia marca.
A continuación seguí dándole forma a la página principal con los colores y su formato, con el logo de la marca en la pestaña de navegación, las carpetas de las imágenes y capturas de pantalla para el readme…
Por último me encargué de la codificación del formulario de nuevo producto y de realizar correcciones en las cabeceras (Navegation) de todos los html, con los enlaces a las páginas principales y a otras disponibles en la barra de navegación de la cabecera tanto en la páginas principal como en las demás.

**5 commits más significativos:**
- [Añadir template y carpeta de imágenes de productos](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/3878cd61e9ec325f2df9cea76fe779052568fc01)
- [Logo en la pestaña de navegación](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/4165849ef7c46c1d0771a907d5ccfba2f4d2c325)
- [Diseño de la cabecera](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/1a297b55c33108fe826742c546150fa862c74481)
- [Formulario de nuevo producto](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/8dfb1561df20e8a1da12a65180ac1d1fca64eceb)
- [CSS personalized](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/ace86c53c42abd79f303c96d7d02b77b3dcc6dc8)

**Ficheros en los que más ha participado:**
- [newProduct.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/newProduct.html)
- [personalized.css](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/css/personalized.css)
- [index.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/index.html)
- [README.md](https://github.com/CodeURJC-FW-2026-27/webapp02/blame/main/README.md)


# PRÁCTICA 2

### Instrucciones de ejecución

#### Requisitos previos
* **Node.js**: v20.x o superior (Versión nuestra es 24.21.0)
* **npm**:v10.x o superior (Versión nuestra es 11.19.0)
* **MongoDB**: v7.0 o superior ejecutándose en local en el puerto 27017

### Pasos para descargar, instalar y ejecutar la aplicación
1. Clonar el repositorio de GitHub y acceder a la carpeta del proyecto:


2. Asegurarse de que el servicio de MongoDB esta activo:
   sudo systemctl start mongod

3. Instalar las dependecias del proyecto:
   npm install

4. Arrancar servidor web:
   npm start

5. Abrir el navegador y acceder a:
   http://localhost:3000/

### Descripción de ficheros

* **`package.json` y `package-lock.json`**: Definen la configuración del proyecto Node.js, el script de arranque (`npm start`) y las dependencias (`express`, `mustache-express`, `mongodb`, `multer`, etc.).
* **`src/app.js`**: Punto de entrada de la aplicación. Configura el servidor Express, el motor de plantillas Mustache, las carpetas de recursos estáticos (`public` y `uploads`), el análisis de formularios y el enrutador principal en el puerto `3000`.
* **`src/router.js`**: Gestiona todas las rutas HTTP de la tienda (listado principal con paginación, búsqueda y filtrado por deporte, detalle de zapatilla, alta, edición y borrado de productos, gestión de imágenes y envío de reseñas).
* **`src/shoes.js`**: Módulo de acceso a datos que conecta con la base de datos `stepup` en MongoDB (colección `shoes`) y define las operaciones de consulta, inserción, actualización y borrado.
* **`src/load_data.js`**: Script de inicialización ejecutado al arrancar que verifica si la colección en MongoDB está vacía y, en caso afirmativo, inserta los datos de ejemplo de `data/data.json` y copia las imágenes iniciales a `uploads/`.
* **`data/data.json` y `data/images/`**: Dataset inicial de zapatillas con sus reseñas de ejemplo y las imágenes asociadas a cada modelo.
* **`views/index.html`**: Plantilla Mustache de la página principal que renderiza dinámicamente el catálogo paginado, la barra de búsqueda y los filtros.
* **`views/producto.html`**: Plantilla Mustache de la vista de detalle de cada zapatilla, incluyendo sus características, botones de edición/eliminación y sección de reseñas.
* **`views/newProduct.html`**: Plantilla Mustache con el formulario para crear (y editar) zapatillas con subida de imagen.
* **`views/header.html` y `views/footer.html`**: *Mustache Partials* que unifican la cabecera de navegación y el pie de página en todas las vistas para evitar código duplicado.
* **`public/css/styles.css` y `public/css/personalized.css`**: Hojas de estilo base y personalizadas de la interfaz web.
* **`public/js/scripts.js`**: Código JavaScript ejecutado en el cliente para validaciones y comportamiento dinámico de la interfaz.
* **`public/images/StepUpLogo.png`**: Logotipo e icono de la tienda STEP-UP.
* **`uploads/`**: Directorio donde se almacenan las imágenes de las zapatillas cargadas inicialmente o subidas desde los formularios.

### Video demostrativo
[ACCEDE AL VIDEO PUBLICADO EN YOUTUBE (Su acceso solo es válido desde este enlace)](https://youtu.be/qKo6H4DjjCo)

### Participación de los integrantes

#### Raúl Cabezas Vallecillo
### Aportación de Raúl Cabezas Vallecillo
Mi participación en el proyecto ha abarcado tanto el desarrollo inicial de la interfaz como la posterior implementación de sus funcionalidades dinámicas.
En la primera fase, trabajé principalmente en el diseño y mejora de las páginas de productos y reseñas, incluyendo la presentación de la información, la navegación y los elementos visuales. También participé en la creación de formularios y en la documentación del proyecto.
En la segunda fase, contribuí a transformar la web en una aplicación dinámica. Trabajé en la integración de MongoDB, la creación de vistas reutilizables con Mustache y el desarrollo del catálogo dinámico, incorporando paginación y filtros.
Por último, participé en la reestructuración del servidor y la lógica de la aplicación, mejorando las rutas, los formularios, las validaciones y la gestión de errores. También colaboré en la depuración general del proyecto y en la traducción de la interfaz al inglés.

**5 commits más significativos:**
- [CommitProvisionalSolucionErrores](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/4decc16150ea4953e2a357084605e0d5a2588d95)
- [SolucionFuncionesRouter](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/52e02977492805cad1f69d33332ce9ca3c591c28)
- [TarjetasDinamicasPaginacionYFiltros](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/2522a8e4e4c8605631a529ac092606cfd626afaa)
- [AñadirPartialsDeHeaderYFooter,ActualizarRutas](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/67a06ad0f5fdb0fddf18764621830ccb94e12323)
- [ProductoYReseñaUnidos](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/74fac2adb1d3e5318da02c7fb04a9d0a9f6837ca)

**5 ficheros en los que más ha participado:**
- [src/router.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/router.js)
- [views/producto.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/views/producto.html)
- [views/shoeForm.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/views/shoeForm.html)
- [views/index.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/views/index.html)
- [src/shoes.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/shoes.js)

#### Sergio García García
Yo lo que he hecho ha sido preparar la practica para que se pueda acceder a local host 3000. Lo 1º que hice fue el package.json mirando lo que tenía un ejercicio de clase para que tenga todas las dependencias de mongo, express, multer y mustache-express, para que se pueda hacer el npm install y luego poder hacer el npm start, y así poder poner nuestra web en http://localhost:3000/. Luego pase todos los archivos de la practica uno a sus respectivas carpetas, como por ejemplo poner en public las images, css y js. Luego poner en la carpeta views los html y también poner en src app.js, load_data.js, router.js y shoe.js.

**5 commits más significativos:**
- [El gitignore, pasar las imagenes , css y js a la carpeta public, y crear el app, router, load_data, y shoes.js que controla las bases de datos de MongoDB](https://github.com/CodeURJC-FW-2026-27/webapp02/compare/6d42ab72b84759106aba76222d3c01efdb0f0a1a...f25929236440e8eba43f3e046150ae828ebaf8f1)
- [data.json](https://github.com/CodeURJC-FW-2026-27/webapp02/compare/51218e65ba40493dbee2c31bac9578ba9319aea6...ecedbaf22b2cbef2df2c389d129830bef0d9b7c0)
- [cambios en el packagejson](https://github.com/CodeURJC-FW-2026-27/webapp02/compare/51218e65ba40493dbee2c31bac9578ba9319aea6...ecedbaf22b2cbef2df2c389d129830bef0d9b7c0)
- [shoes.js y load_data.js](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/c738001cbffb21f1eb967941185f1b3f93ea3202)
- [Cambios hechos por el NPM install](https://github.com/CodeURJC-FW-2026-27/webapp02/compare/96d6db276a566c8c615b7fa99af4800cd470e81a...6d42ab72b84759106aba76222d3c01efdb0f0a1a)

**5 ficheros en los que más ha participado:**
- [package.json](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/package.json)
- [app.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/app.js)
- [load_data](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/load_data.js)
- [router.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/router.js)
- [shoes.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/shoes.js)

#### Alejandro Rodado López de la Reina
Durante mis intervenciones en la práctica 2 me he encargado de transformar los aspectos estáticos de la práctica 1 (datos cartón) por datos dinámicos correspondientes a las categorizaciones y demás, siguiendo las reglas y sintaxis de Mustache. Corregí un aspecto erróneo de la paginación y añadí la sección Añadir zapatilla, el multer y el dinamismo de esta misma sección. Editar y borrar producto también lo implementé yo siguiendo las mismas reglas. Y por último me encargué de realizar el video para hacer una experiencia de usuario en el readme.

**5 commits más significativos:**
- [Corregir paginación y comienzo de la página dinámica producto](https://github.com/CodeURJC-FW-2026-27/webapp02/compare/8bbf359622577ea63e372d016ae5b57d1f7a9caf...c081d54e2003f3bbed6a8430bd038e013c7120d0)
- [Producto Dinamico](https://github.com/CodeURJC-FW-2026-27/webapp02/compare/c081d54e2003f3bbed6a8430bd038e013c7120d0...695e99347a6ef4e8822dd06c297f3e4a40442168)
- [Añadir zapatilla, multer, dinamismo](https://github.com/CodeURJC-FW-2026-27/webapp02/compare/695e99347a6ef4e8822dd06c297f3e4a40442168...b1789977a2000eb1b2134a3f7232ec87ba626a17)
- [Editary borrar producto](https://github.com/CodeURJC-FW-2026-27/webapp02/compare/b1789977a2000eb1b2134a3f7232ec87ba626a17...5de8f1fa4d02cb1d61aa1435731faeeede274204)
- [README VideoExplicativoYoutube](https://github.com/CodeURJC-FW-2026-27/webapp02/compare/bb5fe96473e83cc8f3d4a30eee76004ce3a71797...2676da47a146123d323ee8042be57cf85967df98)

**5 ficheros en los que más ha participado:**
- [router.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/public/js/scripts.js)
- [scripts.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/router.js)
- [shoes.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/shoes.js)
- [producto.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/views/producto.html)
- [index.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/views/index.html)


# PRÁCTICA 3

### Instrucciones de ejecución

#### Requisitos previos
- **Node.js**: v20.x o superior (Versión nuestra es 24.21.0)
- **npm**: v10.x o superior (Versión nuestra es 11.19.0)
- **MongoDB**: v7.0 o superior ejecutándose en local en el puerto 27017

#### Pasos para descargar, instalar y ejecutar la aplicación
1. Clonar el repositorio de GitHub y acceder a la carpeta del proyecto:
   ```bash
   git clone [https://github.com/CodeURJC-FW-2026-27/webapp02.git](https://github.com/CodeURJC-FW-2026-27/webapp02.git)
   cd webapp02
   ```

2. Asegurarse de que el servicio de MongoDB está activo:
   ```bash
   sudo systemctl start mongod
   ```

3. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```

4. Arrancar el servidor web:
   ```bash
   npm start
   ```

5. Abrir el navegador y acceder a:
   ```text
   http://localhost:3000/
   ```

*(No se requieren pasos adicionales ni nuevas dependencias respecto a la Práctica 2)

### Descripción de ficheros

- **`package.json` y `package-lock.json`**: Definen la configuración del proyecto Node.js, el script de arranque (`npm start`) y las dependencias (`express`, `mustache-express`, `mongodb`, `multer`, etc.).
- **`src/app.js`** *(modificado)*: Punto de entrada de la aplicación. Configura el servidor Express, el motor de plantillas Mustache, las carpetas estáticas (`public` y `uploads`), el análisis de formularios (`express.urlencoded`) y el middleware `express.json()` antes del enrutador para procesar peticiones AJAX con cuerpo JSON en el puerto `3000`.
- **`src/router.js`** *(modificado)*: Gestiona las rutas HTTP de la tienda. En esta práctica se adaptan a respuestas JSON las rutas de borrado de zapatilla (`POST /shoe/:id/delete`) y de gestión de reseñas (`POST /shoe/:id/review/new`, `POST /shoe/:id/review/:reviewId/edit` y `POST /shoe/:id/review/:reviewId/delete`), se elimina la ruta `GET /shoe/:id/review/:reviewId/edit` al pasar a edición *inline* y se ajusta `validateReviewData` para admitir `rating` aunque llegue como número en JSON.
- **`src/shoes.js`** *(modificado)*: Módulo de acceso a datos en MongoDB (base de datos `stepup`, colección `shoes`). Además de las operaciones CRUD, devuelve el documento/reseña creada con su `_id` para insertarlo dinámicamente en el DOM y gestiona la eliminación de archivos de imagen asociados.
- **`src/load_data.js`**: Script de inicialización ejecutado al arrancar que comprueba si la colección en MongoDB está vacía y, en ese caso, inserta los datos de `data/data.json` y copia las imágenes iniciales a `uploads/`.
- **`data/data.json` y `data/images/`**: Dataset inicial de zapatillas con sus reseñas de ejemplo y las imágenes asociadas a cada modelo.
- **`views/index.html`**: Plantilla Mustache de la página principal con el catálogo de zapatillas, barra de búsqueda y filtros por deporte.
- **`views/producto.html`** *(modificado)*: Plantilla Mustache del detalle de cada zapatilla. Se añaden `data-shoe-id` en `<main>`, atributos `data-*` en cada tarjeta `.review-card`, el modal de confirmación de borrado de zapatilla (`#deleteShoeModal`) con *spinner*, botones AJAX con *spinners* en las acciones de reseñas, el formulario `#newReviewForm` con `novalidate` y contenedores `.invalid-feedback`, y el enlace a `/js/productDetail.js` debajo de `{{> footer}}`.
- **`views/shoeForm.html`**: Plantilla Mustache reutilizada para crear y editar zapatillas con subida de imagen (en el README de la Práctica 2 aparecía citada como `views/newProduct.html`).
- **`views/header.html` y `views/footer.html`**: *Mustache Partials* que unifican la cabecera de navegación, el pie de página y la carga de scripts/modales comunes en todas las vistas.
- **`views/error.html` y `views/message.html`**: Plantillas de error y confirmación mantenidas temporalmente para las rutas que aún no se han migrado a AJAX y modales de Bootstrap (como el guardado de zapatillas o errores `404` en vistas `GET`).
- **`views/editReview.html`** *(eliminado)*: Se ha suprimido esta vista porque ahora las reseñas se editan *inline* directamente dentro de `views/producto.html`.
- **`public/js/productDetail.js`** *(nuevo)*: Lógica JavaScript de cliente para la página de detalle. Implementa el borrado de la zapatilla con modal de confirmación y *spinner* mediante `fetch`, la validación en tiempo real con Bootstrap y el alta dinámica de reseñas, y la edición *inline* (con validación y cancelación) y borrado dinámico de reseñas sin recargar la página.
- **`public/js/utils.js`** *(nuevo)*: Funciones auxiliares compartidas en cliente (como `showErrorModal` para mostrar errores en un cuadro de diálogo de Bootstrap).
- **`public/js/scripts.js`**: Código JavaScript ejecutado en el cliente para comportamiento general de la interfaz.
- **`public/css/styles.css` y `public/css/personalizado.css`**: Hojas de estilo base y personalizadas de la interfaz web (en el README de la Práctica 2 figuraba como `personalized.css`).
- **`public/images/StepUpLogo.png`**: Logotipo e icono de la tienda STEP-UP.
- **`uploads/`**: Directorio donde se almacenan las imágenes de las zapatillas cargadas inicialmente o subidas desde los formularios.

### Vídeo demostrativo

[ACCEDE AL VIDEO PUBLICADO EN YOUTUBE (Su acceso solo es válido desde este enlace)](https://youtu.be/u8A85EmeGnI)


### Participación de los integrantes


#### Raúl Cabezas Vallecillo
En la Práctica 3 me he encargado principalmente de implementar el scroll infinito en la página principal y la validación y el envío por AJAX del formulario de nueva zapatilla.
En cuanto al catálogo, adapté la página principal (views/index.html) añadiendo los atributos de paginación y filtros, el spinner de carga y el mensaje de fin de catálogo. Además, extraje las tarjetas de producto a un partial reutilizable (views/shoeCards.html) para poder cargarlas dinámicamente. En el servidor (src/router.js) creé el helper fetchCatalogPage y la ruta GET /shoes para devolver fragmentos HTML con los siguientes bloques de 6 zapatillas, mientras que en el cliente (public/js/scripts.js) implementé la función initInfiniteScroll().
Por otro lado, desarrollé la lógica de validación y envío AJAX del formulario de zapatillas en public/js/shoeForm.js, utilizando las clases y los mensajes de Bootstrap (.is-valid, .is-invalid e .invalid-feedback), un spinner de carga y el modal de errores. También implementé la comprobación en tiempo real mediante debounce de que el nombre y el ID no estén duplicados, creando las rutas GET /shoes/check-name y GET /shoes/check-id en src/router.js y sus funciones auxiliares en src/shoes.js. Por último, preparé el formulario base (views/shoeForm.html) y el envío mediante FormData para evitar recargas ante errores de validación o de servidor.

**5 commits más significativos:**
- [Scroll infinito en servidor y el spinner](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/5b8b22c0367d230f4efd58e20398a6f76fcf92e1)
- [Scroll infinito en cliente](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/21d14ecb56efa84bb4e8a7a4e088b9052218180c)
- [Página de nuevo elemento completa, creación de shoeForm](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/21d14ecb56efa84bb4e8a7a4e088b9052218180c)
- [Corrección de error que hizo que la página perdiera su diseño personalizado ](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/4e3928ea08c4eb62448ebefbe793c5b8b99194de)
- [Corrección error en rating cuando llega un número en JSON](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/ee87df7f6c2a05907e97a70daa148c71a1817769)

**5 ficheros en los que más ha participado:**
- [router.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/router.js)
- [shoeForm.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/public/js/shoeForm.js)
- [index.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/views/index.html)
- [scripts.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/public/js/scripts.js)
- [shoeCards.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/views/shoeCards.html)

#### Sergio García García

En la Práctica 3 me he encargado de migrar toda la página de detalle de la zapatilla y la gestión de reseñas a una arquitectura basada en AJAX para evitar recargas completas de página. En el lado del servidor, actualicé `src/shoes.js` y adaptado en `src/router.js` las rutas de borrado de zapatilla y de creación, edición y borrado de reseñas para devolver respuestas JSON, eliminando la antigua ruta `GET /shoe/:id/review/:reviewId/edit` y ajustando `validateReviewData` para admitir la puntuación correctamente tanto en texto como en número. En cuanto a las vistas, eliminé `views/editReview.html` y actualicé `views/producto.html` añadiendo atributos `data-*` en el contenedor principal y en cada tarjeta de reseña, el modal de confirmación de borrado (`#deleteShoeModal`), botones con *spinners* de carga y el formulario de reseñas preparado para validación con Bootstrap (`novalidate` y `.invalid-feedback`). Por último, creé `public/js/productDetail.js` para gestionar con `fetch` el borrado de la zapatilla con confirmación y redirección a `/`, la validación en tiempo real y creación dinámica de reseñas manteniendo los datos si hay error del servidor, y la edición *inline* (con cancelación y validación) y eliminación dinámica de reseñas mediante delegación de eventos.


**5 commits más significativos:**
- [Lectura de JSON en Express, Modal genérico de error,Consistencia de Bootstrap](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/87194e999cb44a407d6143929e00fc1800cf41ec)
- [Adaptaciones para que responda con datos y no con paginas](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/b053a609474d4ee11b8fa37bc72d9602304591c8)
- [preparar el html de producto para que conmtrole la pagina sin recargarla](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/6eb4d3b42bb5abc8b2d4e29ed1a483bced43a363)
- [Crear productDetail y la parte de borrar la zapatilla](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/ab5f5c29c426f75dc0fccd61388ea65debec62aa)
- [parte de editar y borrar reseñas](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/5b1571d47ba16096ea76a71a3f55959870cf7a0a)

**5 ficheros en los que más ha participado:**
- [‎router.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/router.js)
- [utils.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/public/js/utils.js)
- [producto.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/views/producto.html)
- [productDetail.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/public/js/productDetail.js)
- [app.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/app.js)

#### Alejandro Rodado López de la Reina

Durante mis intervenciones en la práctica 3 me he encargado de revisar y adaptar la edición de la entidad principal, siguiendo los requisitos de validación de formularios y las peticiones AJAX, además de reutilizar el código del formulario de creación de zapatillas.

Mi papel en la práctica 3 ha sido principalmente de la revisión y adaptación de la edición de la entidad principal, siguiendo los requisitos de validación de formularios y peticiones AJAX. Además, para ello me he apoyado en la reutilización del código del formulario de creación de zapatillaa.

Después implementé el apartado de formularios con imágenes, añadiendo la previsualización de la imagen seleccionada, la posibilidad de eliminarla antes de enviar el formulario y la funcionalidad de arrastrar y soltar imágenes desde el explorador de archivos.

También intervine en la eliminación de imágenes existentes al editar una zapatilla, tanto en la base de datos de MongoDB como en la carpeta de uploads, además de modificar las vistas de aquellos productos que no tuviesen imagen.

Después de esto, amplié el catálogo a 18 zapatillas para facilitar la demostración del scroll infinito y corregí aspectos relacionados con la persistencia de los datos y las imágenes al reiniciar el servidor. Realicé las correspondientes pruebas de funcionamiento y revisé los requisitos del enunciado y de la rúbrica de la práctica.

Por último, alejándome del carácter técnico de programación, me encargué de la realización del video de la demo y su subida a YouTube e incorporación a la documentación del proyecto.

**5 commits más significativos:**
- [Formularios con imagen - Pagina de editar un elemento - Manejo de imágenes mejorado experiencia](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/400ca4b93cc74edd8dc538660ae70acfe3d1dc9d)
- [Correcciones en router por imagenes y validaciones](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/70a2bbe7f815d44a1ffb0dfb5d3f897dfadd7d36)
- [Preparacion de datos para demo y scroll infinito](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/be1f06f0acb97ff67fcc5b8fa04be8f46edd7528)
- [Persistencia de imágenes - Eliminación de imagenes en uploads](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/bc2ea5774c87696e17508c3d99593d00168ff12f)
- [Correccion sobre la categoria de deporte de las nuevas incorporaciones](https://github.com/CodeURJC-FW-2026-27/webapp02/commit/ebefce6ba8535f8e5ffb511588a01e72f7b10309)

**5 ficheros en los que más ha participado:**
- [shoeForm.html](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/views/shoeForm.html)
- [shoeForm.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/public/js/shoeForm.js)
- [router.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/router.js)
- [load_data.js](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/src/load_data.js)
- [data.json](https://github.com/CodeURJC-FW-2026-27/webapp02/blob/main/data/data.json)

