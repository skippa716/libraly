# Library Management Backend

This backend provides a simple library management API with user authentication, books, members, borrowing, and return tracking.

## Setup

1. Install dependencies:

```bash
cd backend
npm install
```

2. Create the database manually using `backend/schema.sql` in your MySQL client, or let the server create it automatically when it starts.

3. Start the server:

```bash
npm run dev
```

or

```bash
npm start
```

## Defaults

The server uses these defaults:

- host: `localhost`
- user: `root`
- password: `` (empty)
- database: `librarydb`

To override them, set environment variables before starting the server:

```bash
set DB_HOST=your_host
set DB_USER=your_user
set DB_PASSWORD=your_password
set DB_NAME=your_database
```

## API Endpoints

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

- `borrowings.status` is read-only from the client side and updates automatically when a book is returned.
- `schema.sql` contains the table definitions for users, books, members, borrowing, and returning.
