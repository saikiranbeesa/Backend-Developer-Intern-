# API Overview

This document provides a human-friendly summary of all available endpoints, request/response formats, authentication, and error handling for the Scalable REST API.

## Authentication
- All protected endpoints require a JWT in the `Authorization: Bearer <token>` header.
- Register and login endpoints are public.

## Endpoints

### User Registration
`POST /api/v1/auth/register`
- Request: `{ name, email, password }`
- Response: `{ message, user }`

### User Login
`POST /api/v1/auth/login`
- Request: `{ email, password }`
- Response: `{ token, refresh, user }`

### Refresh Token
`POST /api/v1/tokens/refresh`
- Request: `{ token }`
- Response: `{ token }`

### Revoke Token (Logout)
`POST /api/v1/tokens/revoke`
- Request: `{ token }`
- Response: `{ message }`

### Tasks (CRUD)
- All endpoints require JWT

#### List Tasks
`GET /api/v1/tasks`
- Returns all tasks for the user (admin sees all)

#### Create Task
`POST /api/v1/tasks`
- Request: `{ title, description }`
- Response: Task object

#### Get Task
`GET /api/v1/tasks/{id}`
- Returns a single task (only owner or admin)

#### Update Task
`PATCH /api/v1/tasks/{id}`
- Request: `{ title?, description?, completed? }`
- Response: Updated task

#### Delete Task
`DELETE /api/v1/tasks/{id}`
- Only admin can delete
- Response: `{ message: 'Deleted' }`

## Error Handling
- All errors return JSON: `{ message: 'Error message' }`
- Validation errors: `{ errors: [ { msg, param, ... } ] }`

## Security
- Passwords are hashed
- JWT tokens are required for protected routes
- Role-based access enforced

## API Documentation
- See `swagger.yaml` for full OpenAPI spec
- See `postman_collection.json` for ready-to-use requests

---
For more details, see the Swagger file or contact the maintainer.