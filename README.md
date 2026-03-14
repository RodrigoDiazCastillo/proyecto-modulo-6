# Proyecto Módulo 6 - Backend Base

Este proyecto es la base de una aplicación web construida con **Node.js** y **Express**, enfocada en la modularización y buenas prácticas de desarrollo backend.

## Instalación y Ejecución
1. Clonar el repositorio.
2. Ejecutar `npm install` para instalar las dependencias.
3. Crear un archivo `.env` basado en el ejemplo (PORT=3000).
4. Para desarrollo: `npm run dev` (usa nodemon).
5. Para producción: `npm start`.

## Estructura del Proyecto y Justificaciones
- **app.js**: Se eligió como archivo principal por convención estándar en el ecosistema Express, facilitando la lectura para otros desarrolladores.
- **Carpeta /routes**: Permite separar la definición de las URLs de la lógica de negocio, haciendo el código más mantenible.
- **Carpeta /controllers**: Aquí reside la lógica de respuesta. Ayuda a que las rutas se mantengan limpias.
- **Carpeta /middlewares**: Se implementó un logger personalizado que utiliza el módulo `fs` para cumplir con el requerimiento de **persistencia en archivos planos**, registrando cada acceso en `logs/log.txt`.
- **Carpeta /public**: Se utiliza `express.static` para servir archivos que no cambian (HTML estático), optimizando el rendimiento del servidor.

## Tecnologías utilizadas
- Node.js (v18+)
- Express.js
- Dotenv (Gestión de variables de entorno)
- Nodemon (Entorno de desarrollo)
- FS (File System nativo de Node)