import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const tab = (path) =>
    `px-4 py-2 rounded-xl text-sm font-medium transition ${
      pathname === path ? "bg-black text-white" : "bg-gray-100 hover:bg-gray-200"
    }`;

  return (
    <div className="w-full border-b bg-white">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">HRMS Lite</h1>
        <div className="flex gap-2">
          <Link className={tab("/")} to="/">Employees</Link>
          <Link className={tab("/attendance")} to="/attendance">Attendance</Link>
        </div>
      </div>
    </div>
  );
}
