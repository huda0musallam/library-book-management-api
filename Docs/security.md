# Security Design

## Password Hashing

Passwords are hashed using bcryptjs with 12 salt rounds.
Plain-text passwords are never stored in the database.

## Access Tokens

Access tokens are JWTs with a short expiration time.
They are sent in the Authorization Bearer header.

## Refresh Tokens

Refresh tokens use a separate signing secret.
Only their SHA-256 hashes are stored in PostgreSQL.

## Token Rotation

When a refresh token is used:

1. Its signature and expiration are verified.
2. Its stored hash is checked.
3. The old token is revoked.
4. A new access and refresh token pair is issued.

## Authorization

The API supports two roles:

- USER: Read-only book access.
- ADMIN: Full book management access.

## HTTP Status Codes

- 401: Missing or invalid authentication.
- 403: Authenticated user lacks permission.
