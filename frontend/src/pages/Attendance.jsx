import { useEffect, useMemo, useState } from "react";
import { API } from "../api/api";

export default function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmp, setSelectedEmp] = useState("");

  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  //  Range filter
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [records, setRecords] = useState([]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/api/employees");
      setEmployees(res.data);
    } catch (err) {
      setMsg("Failed to load employees");
    }
  };

  const fetchAttendance = async (employeeId) => {
    if (!employeeId) return;
    setLoading(true);
    setMsg("");

    try {
      //  Apply range query if selected
      let url = `/api/attendance/${employeeId}`;

      const queryParams = [];
      if (fromDate) queryParams.push(`fromDate=${fromDate}`);
      if (toDate) queryParams.push(`toDate=${toDate}`);

      if (queryParams.length > 0) {
        url = `${url}?${queryParams.join("&")}`;
      }

      const res = await API.get(url);
      setRecords(res.data);
    } catch (err) {
      setMsg(err?.response?.data?.detail || "Failed to load attendance");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    fetchAttendance(selectedEmp);
  }, [selectedEmp, fromDate, toDate]);

  const markAttendance = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      await API.post("/api/attendance", {
        employeeId: selectedEmp,
        date,
        status,
      });

      setMsg(" Attendance marked successfully");
      fetchAttendance(selectedEmp);
    } catch (err) {
      setMsg(err?.response?.data?.detail || "Failed to mark attendance");
    }
  };

  const sortedRecords = useMemo(() => {
    return [...records].sort((a, b) => b.date.localeCompare(a.date));
  }, [records]);

  //  Counts based on filtered records
  const totalPresent = useMemo(
    () => records.filter((r) => r.status === "Present").length,
    [records]
  );
  const totalAbsent = useMemo(
    () => records.filter((r) => r.status === "Absent").length,
    [records]
  );
  const totalLeave = useMemo(
    () => records.filter((r) => r.status === "Leave").length,
    [records]
  );
  const totalWeekOff = useMemo(
    () => records.filter((r) => r.status === "Week Off").length,
    [records]
  );

  const statusColor = (s) => {
    if (s === "Present") return "text-green-700";
    if (s === "Absent") return "text-red-700";
    if (s === "Leave") return "text-yellow-700";
    return "text-purple-700";
  };

  const clearRange = () => {
    setFromDate("");
    setToDate("");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-lg font-semibold mb-4">Attendance Management</h2>

      {msg && (
        <div className="mb-4 p-3 rounded-xl bg-gray-100 text-sm">{msg}</div>
      )}

      {/*  Mark Attendance */}
      <form
        onSubmit={markAttendance}
        className="bg-white border rounded-2xl p-4 grid grid-cols-1 md:grid-cols-4 gap-3"
      >
        <select
          className="border p-2 rounded-xl"
          value={selectedEmp}
          onChange={(e) => setSelectedEmp(e.target.value)}
          required
        >
          <option value="">Select Employee</option>
          {employees.map((e) => (
            <option key={e.id} value={e.employeeId}>
              {e.employeeId} - {e.fullName}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="border p-2 rounded-xl"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <select
          className="border p-2 rounded-xl"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
          <option value="Leave">Leave</option>
          <option value="Week Off">Week Off</option>
        </select>

        <button className="bg-black text-white py-2 rounded-xl hover:opacity-90">
          Mark Attendance
        </button>
      </form>

      {/*  Date Range Filter */}
      <div className="mt-4 bg-white border rounded-2xl p-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium">Filter Attendance (Date Range)</p>
          <p className="text-xs text-gray-500">
            Example: 1 Jan to 10 Jan records.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-2 items-center">
          <input
            type="date"
            className="border p-2 rounded-xl"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            disabled={!selectedEmp}
          />
          <span className="text-sm text-gray-500">to</span>
          <input
            type="date"
            className="border p-2 rounded-xl"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            disabled={!selectedEmp}
          />

          <button
            type="button"
            className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm"
            onClick={clearRange}
            disabled={!selectedEmp}
          >
            Clear
          </button>
        </div>
      </div>

      {/*  Attendance Records */}
      <div className="mt-6 bg-white border rounded-2xl p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
          <h3 className="font-medium">Attendance Records</h3>

          {selectedEmp && (
            <div className="text-sm text-gray-700 flex gap-4 flex-wrap">
              <span>✅ Present: <b>{totalPresent}</b></span>
              <span>❌ Absent: <b>{totalAbsent}</b></span>
              <span>🟡 Leave: <b>{totalLeave}</b></span>
              <span>🟣 Week Off: <b>{totalWeekOff}</b></span>
            </div>
          )}
        </div>

        {!selectedEmp ? (
          <p className="text-sm text-gray-500">
            Select an employee to view attendance.
          </p>
        ) : loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : sortedRecords.length === 0 ? (
          <p className="text-sm text-gray-500">No attendance records found.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2">Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedRecords.map((r) => (
                <tr key={r.id} className="border-b">
                  <td className="py-2">{r.date}</td>
                  <td className={`font-medium ${statusColor(r.status)}`}>
                    {r.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
