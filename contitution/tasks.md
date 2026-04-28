# GloberBooks Task Breakdown

## Phase 1: Setup

### Task 1: Initialize Project Structure and Dependencies
**Description:** Set up the basic Node.js project structure, create package.json with required dependencies, and install them. This establishes the foundation for the backend.
**Files Created/Modified:** /package.json, /src/app.js, /src/utils/dbConnection.js
**Acceptance Criteria:**
- [ ] package.json contains Node.js, Express, better-sqlite3, Joi, Jest, Supertest
- [ ] npm install completes without errors
- [ ] Basic Express app runs on port 3000
**Time Estimate:** 30 min
**Dependencies:** None

### Task 2: Create Database Schema
**Description:** Define and create the SQLite database schema for the books table with indexes as per plan.md.
**Files Created/Modified:** /database/schema.sql, /src/utils/dbConnection.js (add schema execution)
**Acceptance Criteria:**
- [ ] schema.sql creates books table with all fields and constraints
- [ ] Indexes created for status, title, author
- [ ] DB connection script executes schema on startup
**Time Estimate:** 25 min
**Dependencies:** Task 1

### Task 3: Setup Frontend Project
**Description:** Initialize React project structure and install dependencies for the frontend.
**Files Created/Modified:** /frontend/package.json, /frontend/src/App.js, /frontend/public/index.html
**Acceptance Criteria:**
- [ ] React app created with create-react-app or similar
- [ ] Basic component renders "GloberBooks"
- [ ] npm start works for frontend
**Time Estimate:** 20 min
**Dependencies:** None

## Phase 2: Core Features

### Task 4: Implement Book Model with Validation
**Description:** Create the Book model class with Joi schema for validation as defined in plan.md.
**Files Created/Modified:** /src/models/bookModel.js
**Acceptance Criteria:**
- [ ] Joi schema validates all fields per spec.md
- [ ] Trimming and regex patterns applied
- [ ] Model exports validation function
**Time Estimate:** 30 min
**Dependencies:** Task 1

### Task 5: Implement Book Repository (Data Access)
**Description:** Create the data access layer for book operations using raw SQL queries with better-sqlite3.
**Files Created/Modified:** /src/data/bookRepository.js
**Acceptance Criteria:**
- [ ] Functions for getAllBooks, addBook, updateRating
- [ ] Queries use parameterized statements to prevent injection
- [ ] Handles status filtering
**Time Estimate:** 35 min
**Dependencies:** Task 2, Task 4

### Task 6: Implement Book Service (Business Logic)
**Description:** Develop the service layer with business rules for book management, including validation and duplicate detection.
**Files Created/Modified:** /src/services/bookService.js
**Acceptance Criteria:**
- [ ] Validates inputs using model
- [ ] Implements duplicate check (case-insensitive)
- [ ] Enforces rating rules for completed books
**Time Estimate:** 40 min
**Dependencies:** Task 4, Task 5

### Task 7: Implement Books Controller
**Description:** Create the API controller for book endpoints, handling requests and delegating to service.
**Files Created/Modified:** /src/controllers/booksController.js
**Acceptance Criteria:**
- [ ] GET /api/v1/books returns filtered books
- [ ] POST /api/v1/books adds book with validation
- [ ] PUT /api/v1/books/:id/rating updates rating
**Time Estimate:** 35 min
**Dependencies:** Task 6

### Task 8: Setup Routes and Middleware
**Description:** Configure Express routes for API endpoints and add error handling/validation middleware.
**Files Created/Modified:** /src/app.js, /src/middleware/errorHandler.js, /src/middleware/validation.js
**Acceptance Criteria:**
- [ ] Routes mounted for /api/v1/books
- [ ] Error middleware returns JSON per constitution.md
- [ ] Validation middleware applied to POST/PUT
**Time Estimate:** 30 min
**Dependencies:** Task 7

### Task 9: Build Frontend Components
**Description:** Create React components for displaying book list and adding/editing books.
**Files Created/Modified:** /frontend/src/components/BookList.js, /frontend/src/components/BookForm.js
**Acceptance Criteria:**
- [ ] BookList displays books from API
- [ ] BookForm handles add/edit with validation
- [ ] Components use state for form inputs
**Time Estimate:** 40 min
**Dependencies:** Task 3

### Task 10: Connect Frontend to API
**Description:** Implement API client in frontend to fetch and post data to backend.
**Files Created/Modified:** /frontend/src/services/apiClient.js, /frontend/src/App.js (integrate components)
**Acceptance Criteria:**
- [ ] API calls for GET/POST/PUT work
- [ ] Error handling shows user-friendly messages
- [ ] Data updates UI on success
**Time Estimate:** 35 min
**Dependencies:** Task 8, Task 9

## Phase 3: Tests

### Task 11: Unit Tests for Book Service
**Description:** Write unit tests for the book service business logic using Jest and mocks.
**Files Created/Modified:** /tests/unit/bookService.test.js
**Acceptance Criteria:**
- [ ] Tests cover validation, duplicate detection, rating rules
- [ ] Mocks DB calls
- [ ] 80% coverage achieved
**Time Estimate:** 30 min
**Dependencies:** Task 6

### Task 12: Unit Tests for Book Model
**Description:** Write unit tests for the Book model validation schema.
**Files Created/Modified:** /tests/unit/bookModel.test.js
**Acceptance Criteria:**
- [ ] Tests valid/invalid inputs
- [ ] Covers all fields and constraints
- [ ] Uses AAA pattern
**Time Estimate:** 25 min
**Dependencies:** Task 4

### Task 13: Integration Tests for API
**Description:** Write integration tests for API endpoints using Supertest.
**Files Created/Modified:** /tests/integration/booksApi.test.js
**Acceptance Criteria:**
- [ ] Tests GET, POST, PUT with success/error cases
- [ ] Validates response schemas
- [ ] Uses test fixtures for data
**Time Estimate:** 35 min
**Dependencies:** Task 8

## Phase 4: Documentation

### Task 14: Create README.md
**Description:** Write project README with setup instructions, API docs, and usage guide.
**Files Created/Modified:** /README.md
**Acceptance Criteria:**
- [ ] Includes installation steps
- [ ] Documents API endpoints
- [ ] Explains how to run tests
**Time Estimate:** 20 min
**Dependencies:** None

### Task 15: Generate API Documentation
**Description:** Create detailed API docs with examples from spec.md.
**Files Created/Modified:** /docs/api.md
**Acceptance Criteria:**
- [ ] Documents all endpoints with request/response
- [ ] Includes error codes
- [ ] Formatted in Markdown
**Time Estimate:** 15 min
**Dependencies:** Task 8</content>
<parameter name="filePath">/Users/juliancamilogonzalezlondono/Desktop/Test de ia globant/contitution/tasks.md