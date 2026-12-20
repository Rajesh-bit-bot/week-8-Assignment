# Week 8 – Full-Stack Task Manager

A React + Vite frontend and Node.js + Express + MongoDB backend with email/password registration and login using JWT.

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas account
- VS Code

## 1. Open the project
Extract this ZIP, then open the `Week8_FullStack_Task_Manager` folder in VS Code.

## 2. Configure MongoDB and backend
Open a terminal in VS Code:

```powershell
cd backend
npm install
```

Copy `.env.example` to `.env` and fill in your values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER/YOUR_DATABASE?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

For local MongoDB, you can use:
`MONGODB_URI=mongodb://127.0.0.1:27017/week8_task_manager`

Start the backend:

```powershell
npm run dev
```

Expected API: `http://localhost:5000/api`

## 3. Configure and run frontend
Open a second VS Code terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## 4. Use the app
1. Choose **Create account** and register using your email and password.
2. Log in using the same email and password.
3. Add, edit, complete, and delete your tasks.
4. Use the logout button to end your session.

The app uses email/password authentication (not Google OAuth). Passwords are hashed on the server; the frontend stores the returned JWT in localStorage and sends it as a Bearer token for protected API requests.

## API endpoints
- `POST /api/auth/register` – create an account
- `POST /api/auth/login` – email/password login
- `GET /api/tasks` – list the logged-in user's tasks
- `POST /api/tasks` – create a task
- `GET /api/tasks/:id` – get one task
- `PUT /api/tasks/:id` – replace task fields
- `PATCH /api/tasks/:id` – partially update task fields / completion
- `DELETE /api/tasks/:id` – delete a task
- `GET /api/health` – API health check

## Notes
- Never commit your `.env` file or publish real credentials.
- For a public GitHub repository, push the source code but keep `.env` private.
- `DATABASE_SETUP.md` contains database setup guidance.
- This ZIP provides the application code and setup documentation; you still need to create/configure your own MongoDB database and test the project on your computer.
