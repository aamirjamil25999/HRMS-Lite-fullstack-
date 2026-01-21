# HRMS Lite – Full Stack Coding Assignment

A lightweight HRMS Lite system to manage employees and track daily attendance.

## Features
### Employee Management
- Add employee (Employee ID, Full Name, Email, Department)
- View all employees
- Delete employee

### Attendance Management
- Mark attendance (Date + Present/Absent)
- View attendance records per employee
- Bonus: Total Present Days per employee

## Tech Stack
- Frontend: React (Vite) + Tailwind CSS
- Backend: Python FastAPI
- Database: MongoDB Atlas
- Deployment: Vercel (Frontend) + Render (Backend)

## Run Locally

### Backend
```bash
cd backend
cp .env.example .env
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Create `.env` inside frontend:
```env
VITE_API_URL=http://localhost:8000
```

## API Endpoints
### Employees
- POST `/api/employees`
- GET `/api/employees`
- DELETE `/api/employees/{employeeId}`

### Attendance
- POST `/api/attendance`
- GET `/api/attendance/{employeeId}`

## Notes
- Single admin user (no authentication as per assignment)
- Attendance for same employee & same date will be updated if submitted again
