# Library Management System - Frontend

A frontend for a Library Management System built with React, TypeScript, Redux Toolkit, and TailwindCSS.

## Features

- **Authentication**: Login page that captures username/password and stores JWT securely in localStorage.
- **Protected Routes**: Routes that require authentication are protected.
- **Role-Based UI**: 
  - Regular users can view books and borrow/return books.
  - Admin users can add, edit, and delete books, plus access an admin dashboard.
- **Core Features**:
  - List of books (available to all authenticated users).
  - Add, edit, and delete books (restricted to admin users).
  - Borrow or return a book (available to all authenticated users).
  - Admin dashboard with statistics.
- **State Management**: Uses Redux Toolkit to manage logged-in user state and roles.
- **Styling**: Uses TailwindCSS for a modern, responsive design.
- **Error Handling**: Displays meaningful error messages for unauthorized actions and invalid inputs.

## Tech Stack

- React
- TypeScript
- Vite
- Redux Toolkit
- React Router
- Axios (for HTTP requests)
- TailwindCSS

## Setup Instructions

1. Clone the repository.
2. Navigate to the frontend directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file (if needed) or use the default API URL (`http://localhost:5000`).
5. Start the development server:
   ```bash
   npm run dev
   ```
   The application will run on `http://localhost:5173`.

## API Integration

The frontend communicates with the backend API at `http://localhost:5000` (configured in `src/services/api.js`).

Key API endpoints used:
- `POST /auth/login`: Authenticate user and receive JWT.
- `POST /auth/register`: Register a new user.
- `GET /books`: Fetch all books (requires authentication).
- `POST /books`: Add a new book (admin only).
- `PUT /books/:id`: Update a book (admin only).
- `DELETE /books/:id`: Delete a book (admin only).
- `PATCH /books/:id/status`: Update book status (borrowed/available).

## State Management

- **authSlice**: Manages user authentication state (user object and JWT token).
- **bookSlice**: Manages the list of books fetched from the API.

Both slices use Redux Toolkit for efficient state updates and persist authentication data in localStorage.

## Project Structure

- `src/components`: Reusable components (Navbar, ProtectedRoute, AddBook).
- `src/pages`: Page components (Login, Books, AdminDashboard).
- `src/features`: Redux slices (authSlice, bookSlice).
- `src/services`: API service configuration (api.ts).
- `src/types`: TypeScript interfaces (User, Book).
- `src/app`: Redux store configuration.
- `src/App.tsx`: Main application component with routing.

## Security Notes

- JWT tokens are stored in localStorage and automatically attached to API requests via Axios interceptors.
- Protected routes check for the presence of a JWT token before allowing access.
- Role-based access control is implemented in the UI, with corresponding backend enforcement.

## Future Improvements

- Implement refresh token flow for longer sessions.
- Add search and filter functionality for books.
- Implement form validation with libraries like React Hook Form or Formik.
- Add unit tests with React Testing Library or Cypress.
- Add loading states and better error handling UI.
- Implement pagination for large book lists.
- Add book categories or genres.

## Available Scripts

- `npm run dev`: Start development server.
- `npm run build`: Build for production.
- `npm run preview`: Preview production build.
- `npm run lint`: Run ESLint.
