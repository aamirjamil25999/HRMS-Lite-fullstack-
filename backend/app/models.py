from app.db import employees_col, attendance_col

async def create_indexes():
    await employees_col.create_index("employeeId", unique=True)
    await employees_col.create_index("email", unique=True)

    await attendance_col.create_index(
        [("employeeId", 1), ("date", 1)],
        unique=True
    )
