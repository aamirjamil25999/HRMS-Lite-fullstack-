def to_employee_doc(doc):
    return {
        "id": str(doc["_id"]),
        "employeeId": doc["employeeId"],
        "fullName": doc["fullName"],
        "email": doc["email"],
        "department": doc["department"],
    }

def to_attendance_doc(doc):
    return {
        "id": str(doc["_id"]),
        "employeeId": doc["employeeId"],
        "date": doc["date"],
        "status": doc["status"],
    }
