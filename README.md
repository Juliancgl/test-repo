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
 
## Ejemplos de peticiones (curl)

- Obtener todos los libros:

```bash
curl -sS "http://localhost:3000/api/v1/books" | jq '.'
```

- Obtener libros filtrados por estado (ej. `unread`):

```bash
curl -sS "http://localhost:3000/api/v1/books?status=unread" | jq '.'
```

- Crear un libro (POST):

```bash
curl -sS -X POST "http://localhost:3000/api/v1/books" \
  -H "Content-Type: application/json" \
  -d '{"title":"Clean Code","author":"Robert C. Martin","status":"unread"}' | jq '.'
```

- Actualizar la puntuación de un libro completado (PUT):

```bash
curl -sS -X PUT "http://localhost:3000/api/v1/books/<BOOK_ID>/rating" \
  -H "Content-Type: application/json" \
  -d '{"rating":5}' | jq '.'
```

- Cambiar el estado de un libro (PUT):

```bash
curl -sS -X PUT "http://localhost:3000/api/v1/books/<BOOK_ID>/status" \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}' | jq '.'
```

Reemplaza `<BOOK_ID>` por el `id` recibido al crear el recurso.

## Instrucciones de pruebas (detallado)

- Ejecutar toda la suite (unitarias + integración) y generar cobertura:

```bash
npm test -- --coverage
```

- Ejecutar sólo tests unitarios:

```bash
npx jest "tests/unit" --runInBand
```

- Ejecutar un archivo de test específico:

```bash
npx jest tests/unit/bookService.test.js --runInBand
```

- Ejecutar sólo tests de integración:

```bash
npx jest "tests/integration" --runInBand
```

- Reporte de cobertura:
  - HTML está en `coverage/lcov-report/index.html` después de ejecutar `--coverage`.

Consejos:
- Si los tests que tocan la base de datos fallan localmente, revisa `process.env.DB_PATH` o elimina `database/globerbooks.db` para regenerarla.

## Estructura y archivos clave (más detalle)

- `src/app.js`: arranca y configura Express, registra rutas y middlewares.
- `src/controllers/booksController.js`: handlers HTTP para `/api/v1/books`.
- `src/services/bookService.js`: lógica de negocio (validaciones, reglas, coordinación con repositorio).
- `src/data/bookRepository.js`: consultas SQL parametrizadas hacia SQLite.
- `src/models/bookModel.js`: esquema Joi y función `validateBook`.
- `src/utils/dbConnection.js`: inicializa SQLite; usa `:memory:` cuando `NODE_ENV=test`.
- `src/middleware/errorHandler.js`: formato de errores uniforme `{ error, code, timestamp }`.
- `database/schema.sql`: DDL para la tabla `books` e índices.
- `tests/unit/` y `tests/integration/`: pruebas unitarias y de integración (Jest + Supertest).
- `frontend/`: aplicación React con componentes `BookForm` y `BookList`.

## Resumen de Guías de Desarrollo

- Estilo de código: `camelCase` para funciones/variables, `PascalCase` para clases.
- Límites: funciones < 50 líneas, archivos < 300 líneas cuando sea posible.
- Tests: patrón AAA (Arrange/Act/Assert). Cobertura mínima: 80% para la lógica de negocio.
- Validación: usar Joi para validar y sanitizar entradas. No confiar en datos del cliente.
- Errores: responder siempre con JSON `{ error, code, timestamp }` y códigos HTTP apropiados.
- Seguridad: consultas parametrizadas (prevent SQL injection), evitar exponer trazas de error en producción.
- Commits: mensajes descriptivos tipo `feat(...)`, `fix(...)`, `chore(...)`, `docs(...)`.

---

He completado la documentación principal del proyecto. Si quieres que añada un changelog, ejemplos con `httpie`, o traduzca el README al inglés además del español, lo hago a continuación.
