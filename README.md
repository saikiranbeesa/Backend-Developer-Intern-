# Scalable REST API Project

This workspace contains a backend (Node.js + Express + MongoDB) and a simple frontend (static HTML/JS) to test the APIs.

Folders:
- `backend/` - API server, run with `npm install` then `npm run dev` inside `backend`
- `frontend/` - static `index.html` to interact with the API

Dockerized (recommended for quick dev):

1. Ensure Docker is running.
2. From the repository root run:

	docker-compose up --build

This will start MongoDB, Redis, and the API (port 4000). To create an admin user inside the backend container you can run the seed script:

	docker-compose exec api npm run seed:admin


Scalability notes:

- Split services into microservices: auth service, tasks service, gateway API.
- Use Redis for caching frequent reads and session/token blacklisting.
- Add a load balancer (NGINX) and scale instances behind it.
- Containerize with Docker and orchestrate with Kubernetes for auto-scaling.
