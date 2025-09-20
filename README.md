Happy Meal Web
Descripción del Proyecto
Happy Meal Web es una aplicación web de un restaurante de comida rápida desarrollada con React.js. La aplicación presenta el menú del restaurante, un carrusel de productos y una interfaz para realizar pedidos en línea.

Características Principales
SPA: Navegación fluida y rápida sin recargas de página, gracias al uso de React Router.

Componentes Reutilizables: El código está modularizado en componentes (Menu.jsx, Carousel.jsx, Compra.jsx) para una mejor organización y mantenimiento.

Interfaz Dinámica: Un carrusel de productos y un menú interactivo que permite a los usuarios ver los detalles de los elementos.

Gestión de Estado: Utiliza useState de React para manejar el estado de la aplicación, como la selección de productos y la información del usuario.

Integración con Firebase: Utiliza Firebase Firestore para gestionar la base de datos de las órdenes y un contador de tickets. Además, usa Firebase Authentication para la gestión de usuarios (login y registro).

Tecnologías Utilizadas
Frontend: React.js

Backend como servicio: Firebase (Firestore, Authentication)

Gestión de Paquetes: Node.js y npm

Librerías Adicionales: react-router-dom para el enrutamiento y react-slick para el carrusel.

Estilos: CSS

Aviso Importante sobre Firebase
La configuración original de este proyecto utilizaba una instancia de Firebase que ha sido desactivada por motivos de seguridad.

Para que la aplicación sea completamente funcional, es necesario que configures tu propia instancia de Firebase.

Pasos para Reactivar la Funcionalidad de Firebase:

Crea un Proyecto en Firebase: Dirígete a la Consola de Firebase y crea un nuevo proyecto.

Configura Firestore y Authentication: Habilita los servicios de Firestore Database y Authentication en tu nuevo proyecto.

Obtén tus credenciales: En la configuración de tu proyecto de Firebase, busca tus credenciales y cópialas.

Actualiza el Código: Reemplaza el objeto firebaseConfig en el archivo src/firebase22110155.js con las credenciales de tu proyecto.

Ajusta las Reglas de Firestore: Si es necesario, actualiza las reglas de seguridad de Firestore para permitir la lectura y escritura de datos.

Cómo Ejecutar el Proyecto
Clona el Repositorio:

Instala las Dependencias: Navega a la carpeta del proyecto y ejecuta:

Inicia la Aplicación:

La aplicación se abrirá automáticamente en tu navegador en http://localhost:3000.
