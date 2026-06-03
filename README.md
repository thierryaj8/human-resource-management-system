# HRMS — Human Resource Management System

A full-stack web application for managing an organization's human resources.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express.js, Mongoose
- **Database:** MongoDB
- **Auth:** Express Session + Bcrypt

## Features

- **Dashboard** — live stats: total employees, departments, positions, active & on-leave counts
- **Departments** — full CRUD with search
- **Positions** — full CRUD with qualifications and search
- **Employees** — full CRUD, search, status tracking (ACTIVE, ON LEAVE, LEFT, etc.)
- **Leave Report** — employees currently on leave grouped by department, CSV download
- **Profile** — view account info, upload profile photo

## Getting Started

### Prerequisites
- Node.js
- MongoDB

### Backend

```bash
cd back-end
npm install
```

Create a `.env` file:

```env
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_secret_key
PORT=5000
```

Start the server:

```bash
npm run dev
```

Seed the admin user:

```bash
node seed.js
```

### Frontend

```bash
cd front-end
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Login

| Username | Password |
|---|---|
| ajeneazaAdmin | Admin123 |
