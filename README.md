# KnowledgeAI

KnowledgeAI is a production-ready foundation for a future AI-powered document intelligence SaaS platform. This phase only includes the base full-stack infrastructure, routing, placeholder authentication screens, backend API structure, and MongoDB connection setup.

## Tech Stack

- Frontend: React.js, Vite, JavaScript, React Router, Axios
- Backend: Node.js, Express.js, MongoDB Atlas, Mongoose
- Planned later: Firebase Authentication, Google AI Studio API, document processing, RAG pipeline

## Folder Structure

```text
KnowledgeAI/
  frontend/
    src/
      components/
      pages/
      services/
      assets/
      App.jsx
      main.jsx
  backend/
    src/
      config/
        database.js
      controllers/
        authController.js
      models/
        User.js
      routes/
        authRoutes.js
      middleware/
      services/
      app.js
      server.js
```

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

The Vite app will run on the local URL shown in your terminal.

## Run Backend

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Set these values in `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Backend health check:

```http
GET /
```

Response:

```json
{
  "message": "KnowledgeAI backend running"
}
```

## Current Scope

This boilerplate intentionally does not include real authentication, AI features, document uploads, document parsing, or RAG logic yet. It is ready for those integrations to be added cleanly in later phases.
