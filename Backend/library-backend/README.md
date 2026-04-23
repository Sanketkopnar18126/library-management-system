# Library Management System - Backend

A backend for a Library Management System built with Node.js, Express, TypeORM, and SQLite.

## Features

- **Authentication**: JWT-based authentication with login and register endpoints.
- **Role-Based Access Control (RBAC)**: 
  - Only authenticated users can view books.
  - Only users with the role `admin` can add, edit, or delete books.
- **CRUD Operations for Books**:
  - `GET /books`: Fetch all books (secured).
  - `POST /books`: Add a new book (admin only).
  - `PUT /books/:id`: Update a book (admin only).
  - `DELETE /books/:id`: Delete a book (admin only).
  - `PATCH /books/:id/status`: Update the book's status (borrowed/available).
- **Validation**: Request payload validation using class-validator.
- **Security**: 
  - Passwords hashed using bcrypt.
  - JWT expiration set to 1 hour.
  - Protected routes with middleware.

## Tech Stack

- Node.js
- Express
- TypeORM
- SQLite
- JSON Web Tokens (jsonwebtoken)
- Bcrypt
- Class Validator & Class Transformer
- TypeScript

## Setup Instructions

1. Clone the repository.
2. Navigate to the backend directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file (optional, for custom configuration) or use the default settings.
5. Start the development server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`.

## API Endpoints

### Authentication
- `POST /auth/register`: Register a new user.
  - Body: `{ username, password, role }`
- `POST /auth/login`: Login and receive a JWT.
  - Body: `{ username, password }`

### Books (protected)
- `GET /books`: Get all books.
- `POST /books`: Add a new book (admin only).
  - Body: `{ title, author, publishedYear, status }`
- `PUT /books/:id`: Update a book (admin only).
  - Body: `{ title, author, publishedYear, status }`
- `DELETE /books/:id`: Delete a book (admin only).
- `PATCH /books/:id/status`: Update book status (borrowed/available).
  - Body: `{ status }`

## Running Tests

To run the test suite:
```bash
npm test
```

Note: The tests require Jest and Supertest. They are configured to run with an in-memory SQLite database.

## Project Structure

- `src/entities`: TypeORM entities (User, Book).
- `src/controllers`: Request handlers.
- `src/middleware`: Custom middleware (auth, role, validation).
- `src/routes`: API route definitions.
- `src/dto`: Data Transfer Objects for validation.
- `src/data-source.ts`: TypeORM data source configuration.
- `src/app.ts`: Express app setup.

## Security Notes

- Passwords are hashed using bcrypt with a salt round of 10.
- JWTs are signed with a secret key (in a real application, use an environment variable).
- JWTs expire in 1 hour.
- Role-based access is enforced by middleware.

## Future Improvements

- Implement refresh token flow.
- Add search and filter functionality for books.
- Implement audit logging.
- Add Docker support.
- Use environment variables for configuration (secret, database, etc.).
