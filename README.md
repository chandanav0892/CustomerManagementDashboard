# Customer Management Dashboard

A simple full-stack **Customer Management Dashboard** built using **React (Frontend)** and **Node.js + Express (Backend)**.

This application allows users to:

* Add customers
* View customer list
* Delete customers
* Manage customer data through REST APIs
* Access the dashboard on desktop and mobile devices (responsive UI)

---

# Live Application

Frontend (Vercel):

[https://customer-management-dashboard-one.vercel.app/](https://customer-management-dashboard-one.vercel.app/)

Backend (Render):

[https://customermanagementdashboard.onrender.com/customers](https://customermanagementdashboard.onrender.com/customers)

---

# Tech Stack

Frontend:

* React (Vite)
* CSS (Responsive UI)

Backend:

* Node.js
* Express.js
* CORS middleware

Deployment:

* Frontend → Vercel
* Backend → Render
* Repository → GitHub (Single monorepo)

---

# Project Structure

```
MERN-ASSIGNMENT
│
├── backend
│   ├── server.js
│   ├── package.json
│
├── frontend
│   ├── src
│   ├── App.jsx
│   ├── App.css
│   ├── package.json
│
└── README.md
```

---

# Features

* Add new customers
* Delete customers
* View all customers
* REST API integration
* Responsive layout
* Horizontal scrolling table on mobile
* Clean modern UI styling

---

# Local Setup Instructions

Clone repository:

```
git clone https://github.com/chandanav0892/CustomerManagementDashboard.git
```

Move into project folder:

```
cd MERN-ASSIGNMENT
```

---

# Backend Setup

Navigate to backend folder:

```
cd backend
```

Install dependencies:

```
npm install
```

Start backend server:

```
node server.js
```

Backend runs on:

```
http://localhost:8000
```

Test API:

```
http://localhost:8000/customers
```

---

# Frontend Setup

Open new terminal:

```
cd frontend
```

Install dependencies:

```
npm install
```

Create `.env` file inside frontend folder:

```
frontend/.env
```

Add:

```
VITE_API_URL=http://localhost:8000/customers
```

Start frontend:

```
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```