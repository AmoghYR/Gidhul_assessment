# 🎓 Gisul Assessment Platform

A full-stack e-learning platform where students can register, browse courses, and track their enrollment progress — and admins can manage course content.

---

## 📸 Pages Overview

| Page | Route | Access |
|------|-------|--------|
| Login | `/login` | Public |
| Register | `/register` | Public |
| Course Catalog | `/catalog` | Student only |
| Student Dashboard | `/student` | Student only |
| Admin Dashboard | `/admin` | Admin only |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19 | UI library |
| React Router DOM | 7 | Client-side routing |
| Bootstrap | 5.3 | UI components & responsive layout |
| Vite | 8 | Build tool & dev server |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | ≥ 18 | Runtime |
| Express | 5 | Web framework |
| MongoDB + Mongoose | 9 | Database & ODM |
| JSON Web Token (JWT) | 9 | Authentication |
| bcryptjs | 3 | Password hashing |
| nodemon | 3 | Auto-restart in development |

---

## 📁 Project Structure

```
gisul-assessment/
├── backend/
│   ├── controllers/
│   │   ├── authController.js       # Register & Login logic
│   │   ├── courseController.js     # CRUD for courses
│   │   └── enrollmentController.js # Enrollment logic
│   ├── middleware/
│   │   └── authMiddleware.js       # JWT protect + admin guard
│   ├── models/
│   │   ├── user.js                 # User schema (name, email, password, role)
│   │   ├── course.js               # Course schema
│   │   └── enrollment.js           # Enrollment schema
│   ├── routes/
│   │   ├── authRoutes.js           # POST /api/auth/register, /login
│   │   ├── courseRoutes.js         # GET/POST/PUT/DELETE /api/courses
│   │   └── enrollmentRoutes.js     # GET/POST /api/enrollments
│   ├── .env.example                # Template — copy to .env and fill values
│   ├── .gitignore
│   ├── package.json
│   └── server.js                   # Express app entry point
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx          # Shared navigation bar
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── CourseCatalog.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── App.jsx                 # Routes & protected route logic
│   │   ├── main.jsx                # React entry point
│   │   └── index.css               # Global styles & design tokens
│   ├── .gitignore
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Prerequisites

Make sure you have the following installed before running the project:

- [Node.js](https://nodejs.org/) **v18 or higher**
- [npm](https://www.npmjs.com/) (comes with Node.js)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (free tier works)

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd gisul-assessment
```

---

### 2. Set Up the Backend

#### a) Install dependencies
```bash
cd backend
npm install
```

#### b) Configure environment variables
```bash
# Copy the example file
copy .env.example .env
```

Open `.env` and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_here
```

> **Where to get MONGO_URI?**
> 1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
> 2. Create a free cluster → Click **Connect** → **Drivers**
> 3. Copy the connection string and replace `<password>` with your DB user password

#### c) Start the backend server
```bash
npm start
```

The backend will run at **http://localhost:5000**

✅ You should see:
```
Server is running on port 5000
MongoDB Connected successfully
```

---

### 3. Set Up the Frontend

Open a **new terminal window/tab**:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at **http://localhost:5173**

---

## 🔑 Creating Your First Admin Account

1. Open **http://localhost:5173/register**
2. Fill in your details
3. For **"I am registering as"** — select **Admin**
4. Click **Create Account**
5. Log in with your new credentials
6. You'll be redirected to the **Admin Dashboard** where you can create courses

> ⚠️ The role must be set at registration time. To change a user's role later, update it directly in MongoDB Atlas.

---

## 🌐 API Endpoints

### Auth Routes — `/api/auth`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login and receive JWT token |

**Register Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "Student"
}
```

**Login Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

---

### Course Routes — `/api/courses`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/courses` | Public | Get all courses |
| POST | `/api/courses` | Admin only | Create a new course |
| PUT | `/api/courses/:id` | Admin only | Update a course |
| DELETE | `/api/courses/:id` | Admin only | Delete a course |

---

### Enrollment Routes — `/api/enrollments`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/enrollments` | Student only | Get logged-in student's enrollments |
| POST | `/api/enrollments` | Student only | Enroll in a course |

> **Authorization:** Protected routes require the header:
> ```
> Authorization: Bearer <your_jwt_token>
> ```

---

## ✨ Features

### 👨‍🎓 Student
- Register and log in with email & password
- Browse all available courses with search & category filter
- Enroll in any course with one click
- View enrolled courses with a progress bar on the dashboard
- Logout securely

### 🛠️ Admin
- Log in to a dedicated admin dashboard
- Create new courses (title, category, description, thumbnail URL)
- Edit existing courses
- Delete courses
- View all courses in a searchable table

### 🔐 Security
- Passwords hashed with **bcryptjs**
- Auth protected with **JWT tokens** (1-day expiry)
- Role-based access: `Admin` and `Student` routes are strictly separated
- Token stored in `localStorage` — cleared on logout

---

## 📦 Available Scripts

### Backend (`/backend`)
| Command | Description |
|---------|-------------|
| `npm start` | Start server with nodemon (auto-restart on file change) |

### Frontend (`/frontend`)
| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| `403 Not authorized as admin` | Make sure you registered with role **Admin** and logged in fresh |
| `Failed to connect to the server` | Ensure backend is running on port 5000 |
| `MongoDB connection error` | Check your `MONGO_URI` in `.env` — whitelist your IP in MongoDB Atlas |
| `npm install` fails | Ensure Node.js ≥ v18 is installed (`node -v`) |
| Port already in use | Change `PORT` in `.env` and update the fetch URLs in frontend pages |

---

## 📄 License

This project is for educational/assessment purposes.

---

## 👤 Author

Made with ❤️ for the Gisul Assessment.
