 # GloberBooks

Aplicación full-stack para gestionar tu colección personal de libros y el progreso de lectura.

## Contenido

- Características
- Tecnologías
- Instalación
- Ejecutar la aplicación
- Ejecutar pruebas
- Documentación de la API
- Estructura del proyecto

## Características

- Añadir libros con título y autor
- Registrar estado de lectura: `unread`, `reading`, `completed`
- Valorar libros completados (1-5)
- Filtrar por estado
- Detección de duplicados (título + autor)
- Validación exhaustiva de entradas

## Tecnologías

### Backend
- Node.js v24+
- Express 4.18.x
- SQLite con `better-sqlite3` 12.9.0
- Validación: Joi
- Tests: Jest, Supertest

### Frontend
- React 18.x

## Instalación

### Requisitos previos
- Node.js v24+
- npm 11+

### Backend

Desde la raíz del proyecto:

```bash
cd /ruta/al/proyecto/Test\ de\ ia\ globant
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## Ejecutar la aplicación

### Backend

Desde la raíz del proyecto:

```bash
npm start
```

Por defecto el backend sirve en `http://localhost:3000`.

### Frontend

Desde `frontend`:

```bash
npm start
```

Nota: asegúrate de que el backend esté en funcionamiento antes de abrir el frontend.

## Ejecutar pruebas

### Comandos

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm test -- --watch

# Generar reporte de cobertura
npm test -- --coverage
```

### Tipos de pruebas

- Unitarias: `/tests/unit/` (modelos, servicios, repositorios)
- Integración: `/tests/integration/booksApi.test.js`

Requisito de cobertura mínima: 80% para la lógica de negocio.

## Documentación de la API

Base: `http://localhost:3000/api/v1`

- GET `/books` — Obtener todos los libros (opcional: `?status=unread|reading|completed`).
- POST `/books` — Crear un libro. Body: `{ title, author, status }`.
- PUT `/books/:id/rating` — Establecer puntuación (solo `completed`). Body: `{ rating }`.
- PUT `/books/:id/status` — Actualizar estado. Body: `{ status }`.

Ejemplo de respuesta para GET (200):

```json
{
  "books": [
    {
      "id": "uuid",
      "title": "Clean Code",
      "author": "Robert Martin",
      "status": "completed",
      "rating": 5,
      "date_added": "2024-02-19T10:00:00Z",
      "date_completed": "2024-02-20T15:30:00Z"
    }
  ],
  "total": 1
}
```

Formato de errores (ejemplo):

```json
{
  "error": "Mensaje de error",
  "code": "ERROR_CODE",
  "timestamp": "2026-04-28T12:00:00Z"
}
```

## Estructura del proyecto

```
globerbooks/
├── src/
│   ├── controllers/       # Handlers HTTP
│   ├── services/          # Lógica de negocio
│   ├── data/              # Acceso a datos (SQLite)
│   ├── models/            # Esquemas y validación (Joi)
│   ├── middleware/        # Middlewares (error, validación)
│   └── app.js             # Configuración de Express
├── frontend/              # Aplicación React
├── tests/                 # Tests unitarios e integración
├── database/              # `schema.sql` y base de datos runtime
├── package.json
├── README.md
└── contitution/           # Reglas, especificaciones y plan
```

## Guías de desarrollo

Revisa `contitution/constitution.md` para normas de estilo, testing (patrón AAA), manejo de errores y estándares de seguridad.

## Solución de problemas

- Si el puerto 3000 está ocupado:

```bash
PORT=3001 npm start
```

- Si la base de datos se corrompe, borra `database/globerbooks.db` y se recreará en el siguiente arranque.

## Control de versiones (sugerencia)

```bash
git add README.md
git commit -m "docs(readme): añadir README en español"
```

---

Si quieres que incluya ejemplos de peticiones `curl` o que haga el commit por ti, dime y lo hago.
