# MongoDB Database Setup

## Option A: MongoDB Atlas
1. Create a free MongoDB Atlas account at https://www.mongodb.com/atlas/database.
2. Create a cluster and a database user (username and password).
3. In Network Access, allow your development IP address. Avoid unrestricted access for production.
4. Select **Connect** → **Drivers**, copy the connection string.
5. Replace the username, password, and database name in the string.
6. Paste it as `MONGODB_URI` in `backend/.env`.

Example format (replace every placeholder):
`mongodb+srv://DB_USER:DB_PASSWORD@cluster-name.example.mongodb.net/week8_task_manager?retryWrites=true&w=majority`

If your password contains reserved URL characters, URL-encode them.

## Option B: Local MongoDB
Install and start MongoDB Community Server, then set:

`MONGODB_URI=mongodb://127.0.0.1:27017/week8_task_manager`

## Environment variables
Create `backend/.env` from `.env.example`:

- `PORT`: backend port (5000 by default)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: long, random secret used to sign tokens
- `CLIENT_URL`: frontend origin (http://localhost:5173)

Do not share your `.env` file, database password, or JWT secret.
