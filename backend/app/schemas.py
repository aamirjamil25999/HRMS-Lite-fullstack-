from pydantic import BaseModel, EmailStr, Field
from typing import Literal
from typing import Optional

class EmployeeCreate(BaseModel):
    employeeId: str = Field(..., min_length=1)
    fullName: str = Field(..., min_length=2)
    email: EmailStr
    department: str = Field(..., min_length=2)

class EmployeeOut(BaseModel):
    id: str
    employeeId: str
    fullName: str
    email: str
    department: str

class AttendanceCreate(BaseModel):
    employeeId: str
    date: str
    status: Literal["Present", "Absent"]

class AttendanceOut(BaseModel):
    id: str
    employeeId: str
    date: str
    status: str
class EmployeeUpdate(BaseModel):
    fullName: Optional[str] = Field(None, min_length=2)
    email: Optional[EmailStr] = None
    department: Optional[str] = Field(None, min_length=2)

class AttendanceCreate(BaseModel):
    employeeId: str
    date: str
    status: Literal["Present", "Absent", "Leave", "Week Off"]
   
