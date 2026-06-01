# Library Management Frontend

This frontend is a minimal React + Vite UI for the library management backend.

## Setup

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Run the frontend dev server:

```bash
npm run dev
```

3. Open the local URL shown by Vite (typically `http://localhost:5173`).

## What it does

The app supports:

- User registration and login
- Logout
- Books: add, update, delete, list
- Members: add, update, delete, list
- Borrowings: add, update, delete, list
- Returns: record book returns and update borrowing status
- Daily borrowing report by date

## Backend API

The frontend expects the backend server at `http://localhost:4000`.

### Authentication

- `POST /users/register`
- `POST /users/login`
- `POST /users/logout`

### Books

- `GET /books`
- `POST /books`
- `PUT /books/:id`
- `DELETE /books/:id`

### Members

- `GET /members`
- `POST /members`
- `PUT /members/:id`
- `DELETE /members/:id`

### Borrowings

- `GET /borrowings`
- `POST /borrowings`
- `PUT /borrowings/:id`
- `DELETE /borrowings/:id`

### Returns

- `GET /returns`
- `POST /returns`

### Reports

- `GET /reports/borrowings/daily?date=YYYY-MM-DD`

## Notes

- The UI is already wired to use the existing backend routes.
- If your backend runs on a different host or port, update the `baseURL` in `frontend/src/App.jsx`.
