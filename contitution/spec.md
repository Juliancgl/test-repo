
# GloberBooks Specification

## 1. User Stories

### US-001: Add a New Book
**As a** user  
**I want to** add a new book to my collection  
**So that** I can track books I want to read  

**Acceptance Criteria:**
- Form with title and author fields (both required)
- Status defaults to "unread"
- Success message on addition
- **And** invalid values return error code `INVALID_STATUS`

### US-002: Update Book Status
**As a** user  
**I want to** change the status of a book  
**So that** I can reflect my reading progress  

**Acceptance Criteria:**
- Status options: unread, reading, completed
- When status changes to "completed", set `date_completed`
- **And** invalid values return error code `INVALID_STATUS`

### US-003: Rate a Completed Book
**As a** user  
**I want to** assign a rating to a completed book  
**So that** I can track my opinions  

**Acceptance Criteria:**
- Rating scale: 1-5 (integers only)
- Only allowed for books with status "completed"
- Can update rating after initial assignment

## 2. Business Rules

### BR-001: Status Validation
**Given** a book exists  
**When** a user updates the status  
**Then** system accepts "unread", "reading", "completed"  
**And** invalid values return error code `INVALID_STATUS`

### BR-002: Rating Validation
**Given** a book with status "completed"  
**When** a user assigns a rating  
**Then** system accepts integers 1-5 (inclusive)  
**And** rejects other values with error code `INVALID_RATING`  

**Given** a book with status "unread" or "reading"  
**When** a user attempts to assign a rating  
**Then** system rejects with error code `RATING_NOT_ALLOWED`

### BR-003: Duplicate Detection
**Given** a book with title "Clean Code" and author "Robert Martin" exists  
**When** user adds book with same title and author (case-insensitive, trimmed, ignoring minor variations like subtitles/editions)  
**Then** system prompts: "This book may already exist. Add anyway?"  
**And** user can confirm or cancel

### BR-004: Input Validation
**Given** user inputs title or author  
**When** input contains invalid characters or exceeds limits  
**Then** system trims whitespace, rejects non-allowed characters, and returns field-specific error messages

## 3. Data Model (Conceptual)

### Book Entity
- `id`: string (UUID, system-generated)
- `title`: string (required, 1-500 chars, trimmed, alphanumeric + basic punctuation allowed, no special chars like emojis)
- `author`: string (required, 1-200 chars, trimmed, alphanumeric + spaces/hyphens allowed)
- `status`: enum (unread|reading|completed, default: unread)
- `rating`: integer (1-5, nullable, only for completed books)
- `date_added`: timestamp (system-generated)
- `date_completed`: timestamp (nullable, set when status changes to completed)

## 4. API Contract

### GET /api/v1/books
**Purpose:** Retrieve all books  
**Query Parameters:**  
- `status` (optional): filter by unread|reading|completed  

**Success Response (200):**
```json
{
  "books": [
    {
      "id": "uuid-string",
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

### POST /api/v1/books
**Purpose:** Add a new book  
**Request Body:**
```json
{
  "title": "Clean Code",
  "author": "Robert Martin",
  "status": "unread"
}
```

**Success Response (201):**
```json
{
  "id": "uuid-string",
  "message": "Book added successfully"
}
```

**Error Responses:**
- 400: Validation errors (missing fields, invalid status)
- 409: Duplicate book detected (returns existing book details)

### PUT /api/v1/books/:id/rating
**Purpose:** Set or update rating for a completed book  
**Request Body:**
```json
{
  "rating": 5
}
```

**Success Response (200):**
```json
{
  "message": "Rating updated successfully"
}
```

**Error Responses:**
- 400: Invalid rating (not 1-5) or book not completed
- 404: Book not found

## 4.1 UI Error Handling
- Display specific, user-friendly error messages for validation failures (e.g., "Title must be 1-500 characters and contain only letters, numbers, and basic punctuation")
- For business rule violations, show clear explanations (e.g., "Ratings can only be assigned to completed books")
- Use consistent error styling and provide guidance on how to correct issues

## 5. Out of Scope (Phase 1)
- ❌ Multi-user support/authentication
- ❌ Book cover image uploads
- ❌ Integration with Goodreads/Amazon APIs
- ❌ Social features (sharing lists, reviews)
- ❌ Mobile app (web-only)
- ❌ Advanced search (full-text, tags)

## 6. Performance Assumptions
- Expected data volume: Up to 10,000 books per user (Phase 1 focus on single user)
- SQLite queries should complete in <1 second for filtering by status
- Optimize with indexes on status, title, and author fields

## 7. Security Considerations
- Sanitize all user inputs to prevent SQL injection and XSS
- Apply input validation on both frontend and backend
- Log security events without exposing sensitive data
- No authentication in Phase 1, but prepare for future implementation

## 8. Decision Log

### DEC-001: Duplicate Handling
**Date:** [MM/DD/YYYY]  
**Decision:** Case-insensitive comparison of title + author  
**Rationale:** Users may capitalize differently; strict match would be frustrating

### DEC-002: Rating Editing
**Date:** [MM/DD/YYYY]  
**Decision:** Ratings can be changed after initial assignment  
**Rationale:** Opinions change; flexibility improves UX