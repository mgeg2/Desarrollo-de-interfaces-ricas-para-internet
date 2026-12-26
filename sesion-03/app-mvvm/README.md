# Aplicación React con patrón MVVM

    npm i
    npm run dev

Requiere Node.js 18 o superior.

## Estructura
- `src/models`: datos y acceso a datos (sin React).
- `src/viewmodels`: hooks con el estado y la lógica de presentación.
- `src/views`: componentes que solo pintan y avisan de las acciones.

## Rutas
- `/` inicio
- `/items` todos los items
- `/items/:filtro` items cuyo nombre o categoría contiene el filtro (ej. `/items/audio`)
- `/ayuda/preguntas-frecuentes` y `/ayuda/referencia`
- cualquier otra: página no encontrada
