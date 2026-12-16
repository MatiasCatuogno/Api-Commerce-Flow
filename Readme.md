# CommerceFlow API

## Tecnologías
Node.js, Express, MongoDB, Mongoose, Passport, JWT, Socket.IO, Handlebars, Swagger, Winston, Faker.js, Mocha, Chai y SuperTest Artillery.

## Proyecto:
CommerceFlow API es un proyecto de portafolio diseñado para demostrar la implementación de una API REST con persistencia en MongoDB, arquitectura por capas y funcionalidades propias de una plataforma de comercio electrónico.

Incluye una interfaz de demostración construida con Handlebars y actualización de productos en tiempo real mediante Socket.IO.

## Funcionalidades
- Catálogo con paginación, filtros por categoría y ordenamiento por precio
- Gestión completa de productos y carritos
- Registro e inicio de sesión con Passport y JWT
- Autenticación mediante GitHub OAuth
- Roles y políticas de autorización
- Control de stock y generación de tickets de compra
- Carrito asociado automáticamente a cada usuario
- Manejo centralizado de errores personalizados
- Logging con Winston
- Documentación interactiva con Swagger
- Usuarios simulados con Faker.js
- Pruebas de integración con Mocha, Chai y SuperTest
- Configuración para Docker y Kubernetes
- Integraciones de demostración con Nodemailer y Twilio
- Productos en tiempo real mediante WebSockets

- Escalabilidad y Rendimiento:
- Se realizaron pruebas de carga con Artillery para simular tráfico y analizar el rendimiento bajo estrés.
- Se utilizó el módulo Cluster de Node.js para crear múltiples procesos y aprovechar al máximo los recursos del servidor.
- El proyecto fue containerizado con Docker y orquestado con Kubernetes para asegurar la escalabilidad y alta disponibilidad.

## Instrucciónes de instalación y ejecución:
- Crear base de datos en MongoDB.
- Cambiar variables de entorno de: Puerto, MongoDb, Node_Mode, Github-App, Firmas, Gmail Account & Password, Twillio.

## Scripts:
<!-- Install y Update -->
- Script: "npm install" para instalar las dependencias.

<!-- Server -->
- Script: "npm start" para ejecutar.
- Script: "npm start -- --mode production --persist mongodb -p 5555" Levantar Servidor con Flags.

<!-- Artillery -->
- Script: "artillery report result.json -o artilleryfile.html"
- Script: "artillery quick -c 20 -n 40 http://localhost:8080/ -o result.json"

## Documentación:
- https://commerceflow-igk6.onrender.com/apidocs/
