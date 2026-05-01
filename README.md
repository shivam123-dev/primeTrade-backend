# 🚀 Scalable REST API with Authentication & Role-Based Access

## 📌 Overview
This project is a full-stack application that includes a scalable backend API with JWT authentication and role-based access control, along with a simple frontend UI to interact with the APIs.

---

## 🛠 Tech Stack

### Backend:
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcrypt (password hashing)

### Frontend:
- React (Vite)
- Axios

---

## 🔐 Features

### Authentication
- User Registration
- User Login (JWT-based authentication)
- Password hashing using bcrypt

### Role-Based Access
- User and Admin roles
- Protected routes using middleware

### Task Management (CRUD)
- Create Task
- Get Tasks
- Update Task
- Delete Task (Admin/User control)

### API Design
- RESTful endpoints
- API versioning (`/api/v1`)
- Centralized error handling

---

## 📦 Setup Instructions

### 1. Clone Repo
```bash
git clone <your-repo-url>
cd project-root
```

### 2. Backend Setup
```bash
cd backend
npm install
```

#### Create .env file:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key


#### Run backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
## 🔗 API Endpoints:
### Auth
<ul>
  <li>POST /api/v1/auth/register</li>
  <li>POST /api/v1/auth/login</li>
</ul>
### Tasks (Protected)
<ul>
  <li>GET /api/v1/tasks</li>
  <li>POST /api/v1/tasks</li>
  <li>PUT /api/v1/tasks/:id</li>
  <li>DELETE /api/v1/tasks/:id</li>
</ul>

## 🔐 Security Practices
<ul>
  <li>Password hashing using bcrypt</li>
  <li>JWT-based authentication</li>
  <li>Protected routes middleware</li>
  <li>Role-based authorization</li>
  <li>Input validation (basic)</li>
</ul>

## 📈 Scalability Approach

### This project follows a modular architecture with separation of concerns:
<ul>
  <li>Controllers handle business logic</li>
  <li>Routes define endpoints</li>
  <li>Middleware handles authentication and errors</li>
</ul>

### Future Improvements:
<ul>
  <li>Redis caching for faster responses</li>
  <li>Microservices architecture (auth, tasks separated)</li>
  <li>Load balancing using Nginx</li>
  <li>Docker containerization</li>
  <li>API rate limiting</li>
  <li>Logging (Winston/Morgan)</li>
</ul>
---

### 📄 API Documentation

## 📬 Postman Collection
👉 Do this:

1. Open :contentReference[oaicite:0]{index=0}  
2. Create requests:
   - Register
   - Login
   - Create Task
   - Get Tasks
   - Update Task
   - Delete Task  

3. Add **Authorization → Bearer Token**
4. Click **Export → Collection (v2.1)**  
5. Add file to repo:
postman_collection.json

---

# 🔥 4. Swagger (Optional but BONUS)

If you want extra edge, I can give Swagger setup — but honestly:

👉 Postman is enough for this assignment

---

# 📊 5. How You Satisfy Evaluation Criteria

### ✅ API Design
- REST endpoints
- Proper routes (`/api/v1`)
- Clean modular structure

### ✅ Database Design
- User + Task schema
- Relationship via user ID

### ✅ Security
- JWT
- bcrypt
- protected routes

### ✅ Frontend
- Login/Register UI
- Task CRUD working

### ✅ Scalability
- Modular folders
- Stateless auth (JWT)
- Ready for microservices

---