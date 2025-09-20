# Backend - Recipe Sharing Starter

## Setup
1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Run `npm install`.
3. Run `npm run dev` to start (requires nodemon).

## API overview (examples)
- POST /api/auth/register  { name, email, password }
- POST /api/auth/login     { email, password }
- GET /api/recipes?page=1&limit=10
- GET /api/recipes/:id
- POST /api/recipes (protected) multipart/form-data fields: title, description, ingredients (JSON array), steps (JSON array), image (file)
- PUT /api/recipes/:id (protected)
- DELETE /api/recipes/:id (protected)
- POST /api/recipes/:id/like (protected)
- POST /api/recipes/:id/comments (protected) { text }
