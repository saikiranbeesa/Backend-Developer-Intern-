# Frontend UI for Scalable REST API

This React app provides a simple, clean interface for testing the backend APIs of the Scalable REST API project.

## Features
- User registration and login
- JWT-protected dashboard
- CRUD operations for tasks
- Error and success messages
- Responsive, minimal design

## Getting Started
1. Install dependencies:
   ```powershell
   npm install
   ```
2. Start the app:
   ```powershell
   npm start
   ```
3. The app runs on [http://localhost:3000](http://localhost:3000) and expects the backend at [http://localhost:4000](http://localhost:4000).

## Project Structure
- `src/` contains all React components
- `Dashboard.js` handles CRUD for tasks
- `Login.js` and `Register.js` for authentication

## Notes
- Make sure the backend is running before using the UI
- JWT tokens are stored in localStorage for session management

---
For API details, see the backend documentation and Swagger/Postman collection.