from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pymongo.errors import DuplicateKeyError
from app.schemas import EmployeeUpdate


from app.db import employees_col, attendance_col
from app.schemas import EmployeeCreate, EmployeeOut, AttendanceCreate, AttendanceOut
from app.utils import to_employee_doc, to_attendance_doc
from app.models import create_indexes

app = FastAPI(title="HRMS Lite API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    await create_indexes()

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.post("/api/employees", response_model=EmployeeOut, status_code=201)
async def create_employee(payload: EmployeeCreate):
    try:
        doc = payload.model_dump()
        await employees_col.insert_one(doc)
        saved = await employees_col.find_one({"employeeId": payload.employeeId})
        return to_employee_doc(saved)
    except DuplicateKeyError:
        raise HTTPException(status_code=409, detail="Employee ID or Email already exists")

@app.get("/api/employees", response_model=list[EmployeeOut])
async def get_employees():
    employees = []
    async for doc in employees_col.find().sort("_id", -1):
        employees.append(to_employee_doc(doc))
    return employees

@app.delete("/api/employees/{employee_id}")
async def delete_employee(employee_id: str):
    existing = await employees_col.find_one({"employeeId": employee_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Employee not found")

    await employees_col.delete_one({"employeeId": employee_id})
    await attendance_col.delete_many({"employeeId": employee_id})

    return {"message": "Employee deleted successfully"}

@app.post("/api/attendance", response_model=AttendanceOut, status_code=201)
async def mark_attendance(payload: AttendanceCreate):
    emp = await employees_col.find_one({"employeeId": payload.employeeId})
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")

    await attendance_col.update_one(
        {"employeeId": payload.employeeId, "date": payload.date},
        {"$set": {"status": payload.status}},
        upsert=True
    )

    saved = await attendance_col.find_one({"employeeId": payload.employeeId, "date": payload.date})
    return to_attendance_doc(saved)

@app.get("/api/attendance/{employee_id}", response_model=list[AttendanceOut])
async def get_attendance(
    employee_id: str,
    fromDate: str | None = Query(default=None),
    toDate: str | None = Query(default=None),
):
    emp = await employees_col.find_one({"employeeId": employee_id})
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")

    query = {"employeeId": employee_id}

    #  Date range filter
    if fromDate and toDate:
        query["date"] = {"$gte": fromDate, "$lte": toDate}
    elif fromDate:
        query["date"] = {"$gte": fromDate}
    elif toDate:
        query["date"] = {"$lte": toDate}

    records = []
    async for doc in attendance_col.find(query).sort("date", -1):
        records.append(to_attendance_doc(doc))
    return records

@app.put("/api/employees/{employee_id}", response_model=EmployeeOut)
async def update_employee(employee_id: str, payload: EmployeeUpdate):
    existing = await employees_col.find_one({"employeeId": employee_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Employee not found")

    update_data = {k: v for k, v in payload.model_dump().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields provided to update")

    try:
        await employees_col.update_one(
            {"employeeId": employee_id},
            {"$set": update_data}
        )
        updated = await employees_col.find_one({"employeeId": employee_id})
        return to_employee_doc(updated)
    except DuplicateKeyError:
        raise HTTPException(status_code=409, detail="Email already exists")

