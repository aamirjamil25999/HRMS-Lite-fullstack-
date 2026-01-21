# HRMS Lite – Full Stack Coding Assignment ✅

A lightweight Human Resource Management System (HRMS Lite) built to manage employee records and track daily attendance.

---

## 🚀 Features

###  Employee Management
- Add a new employee  
  - Employee ID (Unique)
  - Full Name
  - Email Address
  - Department
- View list of all employees
- Edit employee details
- Delete employee

###  Attendance Management
- Mark attendance for an employee with:
  - Date
  - Status: **Present / Absent / Leave / Week Off**
- View attendance records employee-wise
- Filter attendance by **Date Range (From - To)**
- Show attendance summary counts:
  - Present / Absent / Leave / Week Off

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Axios
- React Router DOM

### Backend
- Python FastAPI
- MongoDB Atlas (Motor async driver)
- Pydantic validation

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## 🔗 Live Links (Update after deployment)
- **Frontend Live URL:** `YOUR_VERCEL_LINK_HERE`
- **Backend API URL:** `YOUR_RENDER_LINK_HERE`
- **GitHub Repo:** `YOUR_GITHUB_LINK_HERE`

---

## 📌 API Endpoints

###  Employee APIs
- `POST /api/employees` → Add employee
- `GET /api/employees` → List employees
- `PUT /api/employees/{employeeId}` → Update employee
- `DELETE /api/employees/{employeeId}` → Delete employee

###  Attendance APIs
- `POST /api/attendance` → Mark attendance (upsert)
- `GET /api/attendance/{employeeId}` → View attendance
  - Optional Query Params:
    - `fromDate=YYYY-MM-DD`
    - `toDate=YYYY-MM-DD`

###  Health Check
- `GET /health`

---

## ⚙️ Setup & Run Locally

###  Backend Setup (FastAPI)
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000

Backend will run at:
http://localhost:8000

Test health:
http://localhost:8000/health

Frontend Setup (React)
cd frontend
npm install
cp .env.example .env
npm run dev


Backend .env
 
Create file: backend/.env

MONGO_URI=your_mongodb_atlas_uri_here
DB_NAME=your_db_name

Frontend .env

Create file: frontend/.env

VITE_API_URL=http://localhost:8000