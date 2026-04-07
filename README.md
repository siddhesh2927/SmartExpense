# Expense Tracker (MERN)

>A modern, full-stack expense tracker for personal finance management.

## Tech Stack
- **Frontend:** React, Redux Toolkit, Tailwind CSS, Vite
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT

## Project Structure
- `client/` — React frontend
- `server/` — Express/MongoDB backend

## Setup
1. Clone the repo
2. Run `npm install` in both `client` and `server` folders
3. Create `.env` files in both `client` and `server` as needed (see below)
4. Start backend: `cd server && npm start`
5. Start frontend: `cd client && npm run dev`

## Environment Variables
**Never commit `.env` files to git!**
See `.gitignore` for ignored files. Example for `server/.env`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Features
- User authentication (JWT)
- Add, edit, delete expenses
- Budget planning
- Analytics dashboard

## License
MIT
