# GloberBooks Architectural Plan

## 1. Architecture Overview

### High-Level Architecture Diagram
```mermaid
graph TB
    A[Frontend: React SPA] --> B[Backend API: Node.js + Express]
    B --> C[Services Layer]
    C --> D[Data Access Layer]
    D --> E[SQLite Database]
    B --> F[Error Handling Middleware]
    A --> G[CORS Policy]
    B --> H[Input Validation]
```

### Layered Structure Explanation
- **Frontend Layer:** React single-page application handling user interactions, forms, and displaying book data.
- **API Layer (Controllers):** Express routes handling HTTP requests, delegating to services, and returning responses.
- **Services Layer:** Business logic for book operations, validation, and rules enforcement.
- **Data Access Layer:** Abstraction for database interactions using raw SQL queries for lightweight ORM compliance.
- **Database:** SQLite for local storage, with indexes for performance.

### Rationale for Architectural Choices
- Layered architecture aligns with constitution.md principles, ensuring separation of concerns and testability.
- Node.js + Express chosen for simplicity and alignment with allowed frameworks; React for modern frontend.
- SQLite selected for lightweight, file-based storage as per constitution.md.
- No authentication in Phase 1 per spec.md out-of-scope, but structure prepared for future addition.

## 2. Technology Stack Justification

- **Backend Framework:** Node.js + Express
  - Alignment: Matches constitution.md allowed options; supports async/await for asynchronous operations.
  - No approval needed: Core framework.

- **Database:** SQLite with better-sqlite3 library
  - Alignment: Specified in constitution.md; lightweight ORM via raw queries.
  - Flag for approval: better-sqlite3 is a new dependency; requires human approval per constitution.md "ASK FIRST".

- **Frontend Framework:** React
  - Alignment: One of the allowed frameworks in constitution.md; supports component-based UI.
  - No approval needed: Standard choice.

- **Testing Framework:** Jest + Supertest
  - Alignment: Supports unit and integration testing as per constitution.md requirements; AAA pattern.
  - Flag for approval: Jest is common, but confirm if additional libs needed.

- **Validation Library:** Joi (for backend input validation)
  - Alignment: Ensures input sanitization and validation per security standards.
  - Flag for approval: New dependency; requires approval.

- **Build Tools:** npm scripts, ESLint
  - Alignment: Follows code style and linting requirements.
  - No approval needed.

## 3. Folder Structure

```
globerbooks/
├── src/
│   ├── controllers/          # API route handlers (e.g., booksController.js)
│   ├── services/             # Business logic (e.g., bookService.js)
│   ├── data/                 # Data access layer (e.g., bookRepository.js)
│   ├── models/               # Data models and schemas (e.g., bookModel.js)
│   ├── middleware/           # Custom middleware (e.g., errorHandler.js, validation.js)
│   ├── utils/                # Utility functions (e.g., dbConnection.js)
│   └── app.js                # Main Express app setup
├── public/                   # Static files for frontend
├── tests/
│   ├── unit/                 # Unit tests for services/models
│   ├── integration/          # API integration tests
│   └── fixtures/             # Test data
├── frontend/
│   ├── src/
│   │   ├── components/       # React components (e.g., BookForm.js)
│   │   ├── pages/            # Page components
│   │   ├── services/         # API client
│   │   └── App.js
│   ├── public/
│   └── package.json
├── database/
│   └── schema.sql            # SQLite schema
├── package.json
├── README.md
└── .env.example              # Environment variables template
```

### Purpose of Each Major Folder
- `src/`: Backend source code, organized by layers.
- `frontend/`: React application source.
- `tests/`: Test files, separated by type.
- `database/`: Database schema and migrations.
- `public/`: Served static assets.

### Naming Conventions Applied
- camelCase for files and variables (per constitution.md).
- PascalCase for React components.
- Descriptive names, minimum 3 characters.

## 4. Data Models

### Book Model Mapping
- Maps to spec.md Book Entity.
- Technical Structure: JavaScript object with validation.

```javascript
// bookModel.js
const Joi = require('joi');

const bookSchema = Joi.object({
  id: Joi.string().uuid().required(),
  title: Joi.string().min(1).max(500).trim().pattern(/^[a-zA-Z0-9\s\.,!?\-']+$/).required(),
  author: Joi.string().min(1).max(200).trim().pattern(/^[a-zA-Z0-9\s\-]+$/).required(),
  status: Joi.string().valid('unread', 'reading', 'completed').default('unread'),
  rating: Joi.number().integer().min(1).max(5).when('status', { is: 'completed', then: Joi.required(), otherwise: Joi.forbidden() }),
  date_added: Joi.date().iso().required(),
  date_completed: Joi.date().iso().when('status', { is: 'completed', then: Joi.required() })
});
```

### Database Schema (SQLite Tables)
```sql
-- schema.sql
CREATE TABLE books (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL CHECK(LENGTH(title) BETWEEN 1 AND 500),
  author TEXT NOT NULL CHECK(LENGTH(author) BETWEEN 1 AND 200),
  status TEXT NOT NULL DEFAULT 'unread' CHECK(status IN ('unread', 'reading', 'completed')),
  rating INTEGER CHECK(rating BETWEEN 1 AND 5 OR rating IS NULL),
  date_added TEXT NOT NULL,
  date_completed TEXT
);

CREATE INDEX idx_books_status ON books(status);
CREATE INDEX idx_books_title ON books(title);
CREATE INDEX idx_books_author ON books(author);
```

### Field Types, Validations, Constraints
- id: TEXT (UUID), PRIMARY KEY.
- title/author: TEXT with length checks and regex for allowed chars.
- status: TEXT with CHECK constraint.
- rating: INTEGER nullable, with CHECK.
- Dates: TEXT (ISO format).
- Constraints ensure data integrity per spec.md validations.

## 5. API Implementation Plan

### Endpoints from spec.md
- GET /api/v1/books: Retrieve books with optional status filter.
- POST /api/v1/books: Add new book.
- PUT /api/v1/books/:id/rating: Update rating.

### Request/Response Schemas
- GET /api/v1/books
  - Request: Query param `status` (optional, string).
  - Response: 200 { books: [Book], total: number } or error per standards.

- POST /api/v1/books
  - Request: Body { title: string, author: string, status?: string }.
  - Response: 201 { id: string, message: string } or 400/409 errors.

- PUT /api/v1/books/:id/rating
  - Request: Body { rating: number }.
  - Response: 200 { message: string } or 400/404 errors.

### Error Handling Approach
- Use middleware for centralized error handling.
- Return JSON errors per constitution.md standards.
- Validate inputs with Joi; sanitize to prevent injection.
- Log errors without sensitive data.

## 6. Testing Strategy

### Unit Tests (Which Layers)
- Services layer: Test business logic (e.g., validation, duplicate detection) using mocks for DB.
- Models: Test schema validation.
- Utils: Test helper functions.
- Coverage: 80% minimum, AAA pattern.

### Integration Tests (Which Flows)
- API endpoints: Full request/response cycles using Supertest.
- Test success and error cases for all endpoints.
- Mock DB for isolation.

### Test Data Approach
- Use fixtures in tests/fixtures/ for repeatable data.
- Factory functions for generating test books.
- Clean DB between tests.

## 7. Assumptions Made

- Tech Stack Choice: Node.js + Express selected over others for familiarity; flag if preferred alternative.
- ORM: Raw SQL queries with better-sqlite3 to keep lightweight; no full ORM like Sequelize.
- Frontend Routing: Basic React without router, as single-page implied.
- Performance: Assumes <10k books; monitor and optimize if exceeded.
- Security: No auth in Phase 1, but input validation implemented.
- Flag for human validation: Confirm dependency approvals and any implicit decisions.</content>
<parameter name="filePath">/Users/juliancamilogonzalezlondono/Desktop/Test de ia globant/contitution/plan.md