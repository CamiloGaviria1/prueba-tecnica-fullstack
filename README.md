# Prueba Técnica - Full Stack (Lista de Tareas)
Candidato: Camilo Gaviria Mazo

## Estructura del Proyecto
- Carpeta /PruebaTecnica: Contiene el backend en ASP.NET Core.
- Carpeta /prueba-tecnica-frontend: Contiene el frontend en React.

## ¿Cómo ejecutar el Backend?
1. Abrir la solución PruebaTecnica.sln en Visual Studio.
2. Presionar el botón "Iniciar" (Play).
3. La API arrancará y abrirá Swagger en el navegador (puerto 5005 o similar).

## ¿Cómo ejecutar el Frontend?
1. Abrir una terminal y navegar hasta la carpeta /prueba-tecnica-frontend.
2. Ejecutar el comando: npm install (para descargar las dependencias).
3. Ejecutar el comando: npm run dev
4. Abrir en el navegador: http://localhost:5173/

Nota: Si Visual Studio asigna un puerto diferente al 5005 para la API, por favor actualizar la variable API_URL en el archivo src/services/taskService.js del frontend.
