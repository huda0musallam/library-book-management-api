# Library Book Management API

A RESTful API for managing library books, built with **Node.js, Express 5, TypeScript, Prisma ORM 7, and PostgreSQL**.

The application provides CRUD operations for managing books, request validation using Zod, centralized error handling, secure user authentication, role-based authorization, and persistent database storage with PostgreSQL.

## Features

### Book Management

- Create new books.
- Retrieve all books.
- Retrieve a single book by ID.
- Update existing book information.
- Delete books.
- Validate request data using Zod.
- Store book records persistently in PostgreSQL.

### Authentication & Authorization

- User registration and login.
- Secure password hashing using bcrypt.
- JWT access tokens and refresh tokens.
- Refresh token rotation and revocation.
- Authentication middleware to protect API routes.
- Role-based access control (USER and ADMIN).
- Admin-only permissions for creating, updating, and deleting books.
- Centralized error handling for authentication and authorization errors.

### Database & Error Handling

- Manage database queries and migrations using Prisma ORM.
- Handle errors through centralized middleware.
- Validate incoming request data using Zod.

## Technologies Used

| Technology           | Purpose                        |
| -------------------- | ------------------------------ |
| Node.js              | JavaScript runtime             |
| Express 5            | Backend web framework          |
| TypeScript           | Static typing                  |
| PostgreSQL           | Relational database            |
| Prisma ORM 7         | Database access and migrations |
| Zod                  | Request validation             |
| bcryptjs             | Password hashing               |
| JSON Web Token (JWT) | Authentication tokens          |
| Postman              | API testing                    |

## Project Structure

```text
library-book-management-api/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── scripts/
│   └── create-admin.ts
│
├── src/
│   ├── auth/
│   │   ├── auth.schema.ts
│   │   ├── auth.service.ts
│   │   └── auth.types.ts
│   │
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   └── book.controller.ts
│   │
│   ├── generated/
│   │   └── prisma/
│   │
│   ├── lib/
│   │   └── prisma.ts
│   │
│   ├── middleware/
│   │   ├── authenticate.ts
│   │   ├── authorize.ts
│   │   └── error-handler.ts
│   │
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   └── book.routes.ts
│   │
│   ├── schemas/
│   │   └── book.schema.ts
│   │
│   ├── services/
│   │   └── book.service.ts
│   │
│   ├── types/
│   │   ├── book.ts
│   │   └── express.d.ts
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

## Database Models

### Book Model

| Field     | Type          | Description              |
| --------- | ------------- | ------------------------ |
| id        | String (UUID) | Unique book identifier   |
| title     | String        | Book title               |
| author    | String        | Book author              |
| genre     | String        | Book genre               |
| available | Boolean       | Book availability status |

The `available` field defaults to `true`.

### User Model

The User model stores registered user accounts.

| Field    | Description               |
| -------- | ------------------------- |
| id       | Unique user identifier    |
| name     | User's name               |
| email    | Unique email address      |
| password | Hashed password           |
| role     | User role (USER or ADMIN) |

Passwords are hashed using bcrypt before being stored in the database.

### RefreshToken Model

The RefreshToken model stores hashed refresh tokens and their expiration and revocation information.

Refresh tokens are stored as hashes rather than plain-text tokens.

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

Add your environment variables:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/library_management_db?schema=public"

PORT=3000

JWT_ACCESS_SECRET="your_long_random_access_secret"
JWT_REFRESH_SECRET="your_different_long_random_refresh_secret"

ACCESS_TOKEN_EXPIRES_IN="15m"
REFRESH_TOKEN_EXPIRES_IN="7d"

ADMIN_NAME="Library Admin"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="your_strong_admin_password"
```

Replace the database credentials and example values with your own configuration.

**Security:**

- Use long, random, and different values for the JWT secrets.
- Never share your actual secrets or passwords.
- Never commit the `.env` file to GitHub.
- Keep `.env.example` with placeholder values only.

Make sure the `library_management_db` database exists before proceeding.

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

## Create the Admin Account

The project includes a script for creating or updating the administrator account using the credentials configured in `.env`.

Run:

```bash
npm run admin:create
```

The script hashes the administrator password and creates an account with the `ADMIN` role.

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

## Authentication & Authorization

The API uses JSON Web Tokens (JWT) to authenticate users and protect book management routes.

### User Roles

The application supports two roles:

| Role  | Permissions                              |
| ----- | ---------------------------------------- |
| USER  | View all books and retrieve book details |
| ADMIN | View, create, update, and delete books   |

Unauthenticated guests cannot access book endpoints.

### Authentication Flow

1. A user creates an account through the registration endpoint.
2. The password is hashed using bcrypt before being stored.
3. The user logs in using their email and password.
4. The API returns an access token and a refresh token.
5. The access token is sent in the Authorization header when accessing protected endpoints.
6. The refresh token can be used to obtain new tokens.
7. Refresh tokens can be revoked during logout.

### Token Types

| Token         | Purpose                                      |
| ------------- | -------------------------------------------- |
| Access Token  | Used to authenticate API requests            |
| Refresh Token | Used to obtain new access and refresh tokens |

The default token expiration settings are:

- Access Token: 15 minutes
- Refresh Token: 7 days

### Authorization Header

Protected endpoints require a Bearer token:

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Role-Based Access Rules

| Request                        | Expected Status  |
| ------------------------------ | ---------------- |
| Guest accesses book endpoints  | 401 Unauthorized |
| USER retrieves books           | 200 OK           |
| USER creates a book            | 403 Forbidden    |
| USER updates a book            | 403 Forbidden    |
| USER deletes a book            | 403 Forbidden    |
| ADMIN performs book operations | Success response |

## API Endpoints

Base URL:

```text
http://localhost:3000
```

### Authentication Endpoints

| HTTP Method | Endpoint             | Description                             |
| ----------- | -------------------- | --------------------------------------- |
| POST        | `/api/auth/register` | Register a new user                     |
| POST        | `/api/auth/login`    | Log in and receive tokens               |
| POST        | `/api/auth/refresh`  | Refresh authentication tokens           |
| POST        | `/api/auth/logout`   | Revoke a refresh token                  |
| GET         | `/api/auth/me`       | Retrieve the current authenticated user |

### Book Endpoints

All book endpoints require authentication.

| HTTP Method | Endpoint         | Description             | Permission  |
| ----------- | ---------------- | ----------------------- | ----------- |
| GET         | `/api/books`     | Retrieve all books      | USER, ADMIN |
| GET         | `/api/books/:id` | Retrieve a book by ID   | USER, ADMIN |
| POST        | `/api/books`     | Create a new book       | ADMIN       |
| PATCH       | `/api/books/:id` | Update an existing book | ADMIN       |
| DELETE      | `/api/books/:id` | Delete a book           | ADMIN       |

## API Usage Examples

### Authentication

#### Register a User

**POST** `/api/auth/register`

Request Body:

```json
{
  "name": "Test User",
  "email": "user@example.com",
  "password": "UserPassword123!"
}
```

Expected response: `201 Created`

#### Login

**POST** `/api/auth/login`

Request Body:

```json
{
  "email": "user@example.com",
  "password": "UserPassword123!"
}
```

Expected response: `200 OK`

The response includes user information, an access token, and a refresh token.

#### Get Current User

**GET** `/api/auth/me`

Requires a valid access token.

Expected response: `200 OK`

#### Refresh Tokens

**POST** `/api/auth/refresh`

Request Body:

```json
{
  "refreshToken": "YOUR_REFRESH_TOKEN"
}
```

Expected response: `200 OK`

A new token pair is returned, and the previous refresh token is revoked.

#### Logout

**POST** `/api/auth/logout`

Request Body:

```json
{
  "refreshToken": "YOUR_REFRESH_TOKEN"
}
```

Expected response: `200 OK`

The supplied refresh token is revoked.

### Book Management

Book management requests require an access token.

#### Create a Book

**POST** `/api/books`

Requires the `ADMIN` role.

Request Body:

```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "genre": "Self Development"
}
```

Expected response: `201 Created`

#### Retrieve All Books

**GET** `/api/books`

Available to authenticated USER and ADMIN accounts.

Expected response: `200 OK`

#### Retrieve a Book by ID

**GET** `/api/books/:id`

Available to authenticated USER and ADMIN accounts.

Expected response: `200 OK`

#### Update a Book

**PATCH** `/api/books/:id`

Requires the `ADMIN` role.

Request Body:

```json
{
  "available": false
}
```

Expected response: `200 OK`

#### Delete a Book

**DELETE** `/api/books/:id`

Requires the `ADMIN` role.

Expected response: `200 OK`

## Validation and Error Handling

Zod is used to validate incoming request data.

The application uses centralized error-handling middleware to handle:

- Validation errors.
- Authentication errors.
- Authorization errors.
- Malformed JSON.
- Missing books.
- Unexpected server errors.

### HTTP Status Codes

| Status Code | Description                                   |
| ----------- | --------------------------------------------- |
| 200         | Request completed successfully                |
| 201         | Resource created successfully                 |
| 400         | Invalid request or validation error           |
| 401         | Authentication required or invalid token      |
| 403         | Authenticated user does not have permission   |
| 404         | Resource or route not found                   |
| 409         | Conflict, such as an already registered email |
| 500         | Internal server error                         |

## Testing

API endpoints can be tested using Postman.

### Recommended Book Management Tests

- Retrieve all books.
- Create a new book.
- Retrieve a book by ID.
- Update book information.
- Delete a book.
- Submit invalid request data.
- Request a non-existing book.
- Verify that data persists after restarting the server.

### Recommended Authentication Tests

- Register a new user.
- Log in with valid credentials.
- Attempt login with invalid credentials.
- Retrieve the current authenticated user.
- Refresh access and refresh tokens.
- Log out and verify refresh token revocation.

### Recommended Authorization Tests

- Access book endpoints without a token and verify `401 Unauthorized`.
- Access book endpoints as a USER and verify successful read operations.
- Attempt to create a book as a USER and verify `403 Forbidden`.
- Attempt to update a book as a USER and verify `403 Forbidden`.
- Attempt to delete a book as a USER and verify `403 Forbidden`.
- Log in as ADMIN and verify that book CRUD operations are allowed.

## Database Persistence

Book records and user accounts are stored in PostgreSQL rather than in-memory arrays.

Prisma ORM handles database queries and migrations, allowing records to remain available after the application server restarts.

Passwords are stored as bcrypt hashes, and refresh tokens are stored as hashes in the database.

## AI Usage Documentation

AI tools were used as development assistance for understanding Prisma configuration, PostgreSQL integration, TypeScript troubleshooting, authentication implementation, and reviewing implementation details.

See [`docs/ai-usage.md`](docs/ai-usage.md) for additional information about AI assistance during development.

## Future Improvements

Possible future enhancements include:

- Automated unit and integration tests.
- Pagination and filtering.
- API documentation using Swagger.
- Password reset functionality.
- Email verification.

## Author

**Huda Saleh**

GitHub: [huda0musallam](https://github.com/huda0musallam)

## Project Information

**Project:** Library Book Management API

**Focus:** Backend Development – Prisma ORM, PostgreSQL, Authentication, and Role-Based Authorization.
