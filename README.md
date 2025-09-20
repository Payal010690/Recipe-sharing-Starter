# Recipe Sharing Platform - Starter (MERN)

This is a lightweight starter for a Recipe Sharing web app (MERN). It includes a minimal backend (Express + MongoDB + Multer), a minimal frontend (React) and sample assets + a Postman collection to test APIs.

## What's included
- `backend/` - Express server, Mongoose models, auth (JWT), recipe CRUD, multer uploads
- `frontend/` - Minimal React app with pages (Home, Login, Register, Add Recipe, Recipe Detail, Profile)
- `sample_images/` - a few SVG sample images to use as recipe photos
- `postman_collection.json` - minimal Postman collection for the main API endpoints
- `sample_data/recipes.json` - a few dummy recipes you can use to seed the DB

## Quick setup (local dev)

### Prerequisites
- Node.js (>= 16 recommended)
- npm (comes with Node)
- MongoDB (local) *or* a MongoDB Atlas URI

### Backend
```bash
cd backend
cp .env.example .env
# edit .env to put your MONGO_URI and JWT_SECRET
npm install
npm run dev
```
The backend runs on port 5000 by default (http://localhost:5000). Uploaded images will be in `backend/uploads` and served at `http://localhost:5000/uploads/...`

### Frontend
```bash
cd frontend
npm install
npm start
```
The React app runs on port 3000 (http://localhost:3000) and uses the backend API proxy configured in `frontend/package.json`.

### Seed sample data (optional)
You can use the `sample_data/recipes.json` as reference and POST recipes via Postman or the frontend after creating a user and getting a token.

## Git / GitHub
To upload to GitHub:
```bash
git init
git add .
git commit -m "Initial commit - recipe sharing starter"
# create repo on GitHub then:
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

---
See the `backend/README.md` and `frontend/README.md` for more details.
