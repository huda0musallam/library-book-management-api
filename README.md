# Library Book Management API

A RESTful API for managing library books, built with **Node.js, Express 5, TypeScript, Prisma ORM, and PostgreSQL**.

This project provides CRUD operations for managing books, with request validation using Zod and persistent data storage using PostgreSQL.

## Features

- Create new books.
- Retrieve all books.
- Retrieve a book by its ID.
- Update existing book information.
- Delete books.
- Validate request bodies using Zod.
- Handle errors with centralized error-handling middleware.
- Store data persistently in PostgreSQL using Prisma ORM.

## Technologies Used

- **Node.js** – JavaScript runtime.
- **Express 5** – Backend web framework.
- **TypeScript** – Static typing.
- **PostgreSQL** – Relational database.
- **Prisma ORM 7** – Database access and migrations.
- **Zod** – Request validation.
- **Postman** – API testing.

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
│   │
│   ├── generated/
│   │   └── prisma/
│   │
│   ├── lib/
│   │   └── prisma.ts
│   │
│   ├── middleware/
│   │   └── error-handler.ts
│   │
│   ├── routes/
│   │   └── book.routes.ts
│   │
│   ├── schemas/
│   │   └── book.schema.ts
│   │
│   ├── services/
│   │   └── book.service.ts
│   │
│   ├── types/
│   │   └── book.ts
│   │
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

Each book contains the following fields:

| Field     | Type          | Description            |
| --------- | ------------- | ---------------------- |
| id        | String (UUID) | Unique book identifier |
| title     | String        | Book title             |
| author    | String        | Book author            |
| genre     | String        | Book category          |
| available | Boolean       | Availability status    |

The `available` field defaults to `true`.

## Installation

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

## Environment Variables

Create a `.env` file in the project root directory.

Add your PostgreSQL connection string:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/library_management_db?schema=public"
PORT=3000
```

Replace `USER` and `PASSWORD` with your PostgreSQL credentials.

Make sure the `library_management_db` database exists before running migrations.

**Important:** Never commit your actual `.env` file or database credentials to GitHub.

## Database Setup

### 1. Generate Prisma Client

```bash
npm run db:generate
```

### 2. Run database migrations

```bash
npm run db:migrate -- --name init
```

This creates and applies the database migration based on the Prisma schema.
