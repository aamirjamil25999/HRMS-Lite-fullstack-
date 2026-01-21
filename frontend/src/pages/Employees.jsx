import { useEffect, useState } from "react";
import { API } from "../api/api";

export default function Employees() {
  const [form, setForm] = useState({
    employeeId: "",
    fullName: "",
    email: "",
    department: "",
  });

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  //  Edit state
  const [editEmpId, setEditEmpId] = useState(null);
  const [editForm, setEditForm] = useState({
    fullName: "",
    email: "",
    department: "",
  });

  const fetchEmployees = async () => {
    setLoading(true);
    setMsg("");
    try {
      const res = await API.get("/api/employees");
      setEmployees(res.data);
    } catch (err) {
      setMsg(err?.response?.data?.detail || "Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addEmployee = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await API.post("/api/employees", form);
      setForm({ employeeId: "", fullName: "", email: "", department: "" });
      setMsg(" Employee added successfully");
      fetchEmployees();
    } catch (err) {
      setMsg(err?.response?.data?.detail || "Failed to add employee");
    }
  };

  const deleteEmployee = async (employeeId) => {
    const ok = confirm("Are you sure you want to delete this employee?");
    if (!ok) return;

    setMsg("");
    try {
      await API.delete(`/api/employees/${employeeId}`);
      setMsg(" Employee deleted successfully");
      fetchEmployees();
    } catch (err) {
      setMsg(err?.response?.data?.detail || "Failed to delete employee");
    }
  };

  const startEdit = (emp) => {
    setEditEmpId(emp.employeeId);
    setEditForm({
      fullName: emp.fullName,
      email: emp.email,
      department: emp.department,
    });
    setMsg("");
  };

  const cancelEdit = () => {
    setEditEmpId(null);
    setEditForm({ fullName: "", email: "", department: "" });
  };

  const updateEmployee = async (employeeId) => {
    setMsg("");
    try {
      await API.put(`/api/employees/${employeeId}`, editForm);
      setMsg(" Employee updated successfully");
      cancelEdit();
      fetchEmployees();
    } catch (err) {
      setMsg(err?.response?.data?.detail || "Failed to update employee");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-lg font-semibold mb-4">Employee Management</h2>

      {msg && (
        <div className="mb-4 p-3 rounded-xl bg-gray-100 text-sm">{msg}</div>
      )}

      {/*  ADD Employee */}
      <form
        onSubmit={addEmployee}
        className="bg-white border rounded-2xl p-4 grid grid-cols-1 md:grid-cols-4 gap-3"
      >
        <input
          className="border p-2 rounded-xl"
          placeholder="Employee ID (unique)"
          value={form.employeeId}
          onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
          required
        />

        <input
          className="border p-2 rounded-xl"
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          required
        />

        <input
          className="border p-2 rounded-xl"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          className="border p-2 rounded-xl"
          placeholder="Department"
          value={form.department}
          onChange={(e) => setForm({ ...form, department: e.target.value })}
          required
        />

        <button className="md:col-span-4 bg-black text-white py-2 rounded-xl hover:opacity-90">
          Add Employee
        </button>
      </form>

      {/*  LIST + EDIT */}
      <div className="mt-6 bg-white border rounded-2xl p-4">
        <h3 className="font-medium mb-3">All Employees</h3>

        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : employees.length === 0 ? (
          <p className="text-sm text-gray-500">No employees found.</p>
        ) : (
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="py-2">Employee ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((emp) => {
                  const isEditing = editEmpId === emp.employeeId;

                  return (
                    <tr key={emp.id} className="border-b align-top">
                      <td className="py-2">{emp.employeeId}</td>

                      <td>
                        {isEditing ? (
                          <input
                            className="border p-2 rounded-xl w-full"
                            value={editForm.fullName}
                            onChange={(e) =>
                              setEditForm({ ...editForm, fullName: e.target.value })
                            }
                          />
                        ) : (
                          emp.fullName
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            className="border p-2 rounded-xl w-full"
                            value={editForm.email}
                            onChange={(e) =>
                              setEditForm({ ...editForm, email: e.target.value })
                            }
                          />
                        ) : (
                          emp.email
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            className="border p-2 rounded-xl w-full"
                            value={editForm.department}
                            onChange={(e) =>
                              setEditForm({ ...editForm, department: e.target.value })
                            }
                          />
                        ) : (
                          emp.department
                        )}
                      </td>

                      <td className="text-right">
                        {isEditing ? (
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => updateEmployee(emp.employeeId)}
                              className="px-3 py-1 rounded-xl bg-green-100 hover:bg-green-200"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="px-3 py-1 rounded-xl bg-gray-100 hover:bg-gray-200"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => startEdit(emp)}
                              className="px-3 py-1 rounded-xl bg-blue-100 hover:bg-blue-200"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => deleteEmployee(emp.employeeId)}
                              className="px-3 py-1 rounded-xl bg-red-100 hover:bg-red-200"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
