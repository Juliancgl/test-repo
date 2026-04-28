# Project Constitution: GloberBooks

## Tech Stack

- **Backend:** [Your language/framework: Node.js + Express / Python + FastAPI / Java + Spring Boot]
- **Database:** SQLite with simple ORM (keep it lightweight)
- **Frontend:** [Your framework: React / Angular / Vue / Plain HTML + JS]

## Architecture Principles

- Layered architecture: Controllers → Services → Data Access
- Dependency injection where applicable
- Single Responsibility Principle for all classes/modules

## Boundaries

### ✅ ALWAYS DO
- Write unit tests for all business logic before finalizing a task
- Follow RESTful API naming conventions (use ` /api/v1/` prefix)
- Use explicit error handling and return standard HTTP status codes
- Add comments for all public interfaces
- Use the native async/concurrency pattern of the chosen backend framework
- Validate all user inputs
- Validate and sanitize all user inputs to prevent injection attacks

### ⚠ ASK FIRST
- Before adding any new third-party dependencies/libraries
- Before modifying the database schema
- Before adding new entities/tables
- Before changing architectural patterns

### 🚫 NEVER DO
- Never hardcode secrets, API keys, or sensitive data in code
- Never skip writing tests for business logic
- Never use `SELECT *` in production code
- Never store passwords in plaintext
- Never add features not in `spec.md`

## Code Style

- Naming: `camelCase` for variables/functions, `PascalCase` for classes
- Max function length: 50 lines
- Max file length: 300 lines
- Descriptive variable names (minimum 3 characters)

## Error Handling Standards

All errors must return:

```json
{
	"error": "Human-readable message",
	"code": "ERROR_CODE",
	"timestamp": "ISO-8601"
}
```

Status codes:

- `200`: Success with data
- `201`: Resource created
- `400`: Validation errors (return field-specific messages)
- `404`: Resource not found
- `401`: Unauthorized access
- `403`: Forbidden / insufficient permissions
- `409`: Conflict when a resource already exists or cannot be processed as requested
- `422`: Unprocessable entity for semantic validation errors
- `500`: Unexpected server errors

## Security Standards

- Protect all endpoints with authentication and authorization where applicable
- Use strong password hashing and salting for credential storage
- Never hardcode secrets, API keys, or sensitive data in code; use environment variables or secret management
- Validate and sanitize input data to prevent SQL/ORM injection, XSS, and other attacks
- Apply secure headers and a minimal CORS policy for public APIs
- Log security-relevant events without exposing sensitive data

## Testing Requirements

- Minimum 80% code coverage
- Test file naming: `[filename].test.[ext]` or `[filename].spec.[ext]`
- Use AAA pattern: Arrange, Act, Assert
- Mock external dependencies (DB, APIs)
- Include unit tests for business logic and integration tests for core API flows
- Cover success and error cases for validation, authentication, and resource access
- Use fixtures or test factories for repeatable test data
- Ensure tests validate consistent response structure and status codes

## API Standards

- All endpoints prefixed with `/api/v1/`
- RESTful conventions (GET/POST/PUT/DELETE)
- Use resource-based routes and avoid action verbs in endpoint names
- Example routes:
	- `GET /api/v1/books`
	- `GET /api/v1/books/{id}`
	- `POST /api/v1/books`
	- `PUT /api/v1/books/{id}`
	- `DELETE /api/v1/books/{id}`
- Consistent response format