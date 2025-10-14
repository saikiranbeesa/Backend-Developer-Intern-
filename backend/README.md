
# Scalable REST API Backend

This project is a robust REST API for user authentication, role-based access, and task management, built with Node.js, Express, Sequelize (MySQL), JWT, and Docker. It is designed for scalability, security, and easy integration with any frontend.

## Features
- User registration and login with password hashing (bcrypt)
- JWT authentication and refresh tokens
- Role-based access control (user/admin)
- CRUD APIs for tasks (private per user, admin can view all)
- Input validation and error handling
- API versioning (`/api/v1/...`)
- API documentation (Swagger & Postman)
- Scalable structure for future modules
- Docker Compose for easy setup (MySQL, Redis, API)

## Getting Started
1. Copy `.env.example` to `.env` and fill in your secrets and DB config.
2. Install dependencies:
	```powershell
	npm install
	```
3. Start services with Docker Compose:
	```powershell
	docker-compose up
	```
	Or run locally:
	```powershell
	npm run dev
	```
4. Register a user via `/api/v1/auth/register`. To make an admin, update the user's `role` in the database to `admin`.

## API Documentation
- **Swagger:** See `src/docs/swagger.yaml` for full OpenAPI spec. You can serve it with [swagger-ui-express](https://www.npmjs.com/package/swagger-ui-express) or import into Swagger Editor.
- **Postman:** Use `postman_collection.json` for ready-to-test requests.

## Scalability Notes
- Modular codebase: Easily add new entities/routes
- Dockerized: Supports horizontal scaling, easy deployment
- Redis included for caching/session (optional)
- Can be split into microservices for larger teams
- Ready for cloud deployment (Azure, AWS, GCP)

## Security
- Passwords hashed with bcrypt
- JWT tokens for stateless auth
- Input validation (express-validator)
- Role-based middleware

## Project Structure
- `src/models/` - Sequelize models for User, Task, RefreshToken
- `src/routes/` - Modular Express routes
- `src/middleware/` - Auth, role, error handling
- `src/docs/` - Swagger and OpenAPI files

---
For frontend UI, see the `/frontend` folder. For questions, see API docs or contact the maintainer.
