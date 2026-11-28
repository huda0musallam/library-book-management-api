# Library Book Management API

A RESTful API for managing library books, built with **Node.js, Express 5, TypeScript, Prisma ORM 7, and PostgreSQL**.

The application provides CRUD operations for managing books, request validation using Zod, centralized error handling, and persistent database storage with PostgreSQL.

## Features

- Create new books.
- Retrieve all books.
- Retrieve a single book by ID.
- Update existing book information.
- Delete books.
- Validate request data using Zod.
- Handle errors through centralized middleware.
- Store book records persistently in PostgreSQL.
- Manage database queries and migrations using Prisma ORM.

## Technologies Used

| Technology   | Purpose                        |
| ------------ | ------------------------------ |
| Node.js      | JavaScript runtime             |
| Express 5    | Backend web framework          |
| TypeScript   | Static typing                  |
| PostgreSQL   | Relational database            |
| Prisma ORM 7 | Database access and migrations |
| Zod          | Request validation             |
| Postman      | API testing                    |

## Project Structure

```text
library-book-management-api/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── src/
│   ├── controllers/
│   │   └── book.controller.ts
│   ├── generated/
│   │   └── prisma/
│   ├── lib/
│   │   └── prisma.ts
│   ├── middleware/
│   │   └── error-handler.ts
│   ├── routes/
│   │   └── book.routes.ts
│   ├── schemas/
│   │   └── book.schema.ts
│   ├── services/
│   │   └── book.service.ts
│   ├── types/
│   │   └── book.ts
│   ├── app.ts
│   └── server.ts
│
├── docs/
│   └── ai-usage.md
│
├── .env.example
├── .gitignore
├── package.json
├── prisma7.config.ts
└── tsconfig.json
```

## Book Model

The application uses a `Book` model with the following fields:

| Field     | Type          | Description              |
| --------- | ------------- | ------------------------ |
| id        | String (UUID) | Unique book identifier   |
| title     | String        | Book title               |
| author    | String        | Book author              |
| genre     | String        | Book genre               |
| available | Boolean       | Book availability status |

The `available` field defaults to `true`.

## Installation

### Prerequisites

Make sure you have the following installed:

- Node.js 18 or later
- npm
- PostgreSQL

### 1. Clone the repository

```bash
git clone https://github.com/huda0musallam/library-book-management-api.git
```

### 2. Navigate to the project directory

```bash
cd library-book-management-api
```

### 3. Install dependencies

```bash
npm install
```

## Environment Configuration

Create a `.env` file in the root directory.

Add your PostgreSQL connection string:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/library_management_db?schema=public"
PORT=3000
```

Replace `USER` and `PASSWORD` with your PostgreSQL credentials.

Make sure the `library_management_db` database exists before proceeding.

**Security:** Never commit your actual `.env` file or database credentials to GitHub. The `.env.example` file provides a template for configuration.

## Database Setup

This project uses Prisma ORM 7 with PostgreSQL.

### 1. Generate Prisma Client

```bash
npm run db:generate
```

This generates the Prisma Client based on the Prisma schema.

### 2. Apply database migrations

```bash
npm run db:migrate
```

This applies the existing migrations and synchronizes the database schema.

To create a new migration after changing the Prisma schema, use:

```bash
npm run db:migrate -- --name migration_name
```

Replace `migration_name` with a descriptive name for your migration.

### 3. Open Prisma Studio (Optional)

```bash
npm run db:studio
```

Prisma Studio provides a visual interface for viewing and managing database records.

## Running the Application

### Development Mode

```bash
npm run dev
```

The server runs at:

```text
http://localhost:3000
```

### Type Checking

```bash
npm run typecheck
```

### Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## API Endpoints

Base URL:

```text
http://localhost:3000/api/books
```

| HTTP Method | Endpoint         | Description             |
| ----------- | ---------------- | ----------------------- |
| GET         | `/api/books`     | Retrieve all books      |
| GET         | `/api/books/:id` | Retrieve a book by ID   |
| POST        | `/api/books`     | Create a new book       |
| PATCH       | `/api/books/:id` | Update an existing book |
| DELETE      | `/api/books/:id` | Delete a book           |

## API Usage Examples

### Create a Book

**POST** `/api/books`

Request Body:

```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "genre": "Self Development"
}
```

Expected response: `201 Created`

### Retrieve All Books

**GET** `/api/books`

Expected response: `200 OK`

### Retrieve a Book by ID

**GET** `/api/books/:id`

Expected response: `200 OK`

### Update a Book

**PATCH** `/api/books/:id`

Request Body:

```json
{
  "available": false
}
```

Expected response: `200 OK`

### Delete a Book

**DELETE** `/api/books/:id`

Expected response: `200 OK`

## Validation and Error Handling

Zod is used to validate incoming request data.

The application uses centralized error-handling middleware to handle validation errors, malformed JSON, missing books, and unexpected server errors.

| Status Code | Description                         |
| ----------- | ----------------------------------- |
| 200         | Request completed successfully      |
| 201         | Resource created successfully       |
| 400         | Invalid request or validation error |
| 404         | Resource or route not found         |
| 500         | Internal server error               |

## Testing

API endpoints can be tested using Postman.

Recommended test scenarios:

- Retrieve all books.
- Create a new book.
- Retrieve a book by ID.
- Update book information.
- Delete a book.
- Submit invalid request data.
- Request a non-existing book.
- Verify that data persists after restarting the server.

## Database Persistence

Book records are stored in PostgreSQL rather than an in-memory array.

Prisma ORM handles database queries and migrations, allowing records to remain available after the application server restarts.

## AI Usage Documentation

AI tools were used as development assistance for understanding Prisma configuration, PostgreSQL integration, TypeScript troubleshooting, and reviewing implementation details.

See [`docs/ai-usage.md`](docs/ai-usage.md) for additional information about AI assistance during development.

## Future Improvements

Possible future enhancements include:

- Automated unit and integration tests.
- Pagination and filtering.
- Authentication and authorization.
- API documentation using Swagger.

## Author

**Huda Saleh**

GitHub: [huda0musallam](https://github.com/huda0musallam)

## Project Information

**Project:** Library Book Management API

**Focus:** Backend Development – Prisma ORM and PostgreSQL Integration.
