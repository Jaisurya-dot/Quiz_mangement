 import React from "react";
import {
  FaTh as DashboardIcon,
  FaBars as ToggleIcon,
  FaCog as SettingsIcon,
  FaUserGraduate as StudentsIcon,
  FaChartBar as ResultsIcon,
  FaBars as ExamsIcon,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const sidebarItems = [
  { label: "Dashboard", icon: <DashboardIcon className="h-5 w-5" />, link: "/admin" },
  { label: "Exams", icon: <ExamsIcon className="h-5 w-5" />, link: "/admin/Exam_Portal" },
  { label: "Students", icon: <StudentsIcon className="h-5 w-5" />, link: "/admin/students" },
  { label: "Results", icon: <ResultsIcon className="h-5 w-5" />, link: "/admin/results" },
  
];

const Sidebar = ({ open, setOpen }) => {
  const location = useLocation();

  return (
    <aside
      aria-label="Sidebar navigation"
      className={`fixed top-0 left-0 h-screen z-50 flex flex-col bg-white shadow-lg transition-all duration-300 ${
        open ? "w-64" : "w-16"
      }`}
    >
      <header className="flex items-center relative px-4 py-4 border-b border-gray-200 min-h-[64px]">
        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
          aria-expanded={open}
          className="p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded absolute top-4 left-3 hover:bg-blue-50 transition-colors"
        >
          <ToggleIcon className="h-6 w-6 text-blue-600" aria-hidden="true" />
        </button>
        {open && (
          <h1 className="text-xl font-bold text-blue-900 ml-10 whitespace-nowrap">
            QuizWhiz
          </h1>
        )}
      </header>

      <nav role="navigation" className="mt-4 flex flex-col flex-grow overflow-y-auto">
        {sidebarItems.map(({ label, icon, link }) => {
          const isActive = location.pathname === link;
          return (
            <Link
              key={label}
              to={link}
              className={`flex items-center gap-3 px-4 py-3 text-base font-medium transition-colors ${
                isActive
                  ? "bg-blue-100 text-blue-700 border-r-4 border-blue-600"
                  : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              } ${!open && "justify-center"}`}
              aria-current={isActive ? "page" : undefined}
              title={!open ? label : undefined}
            >
              <span className={`${!open && "mx-auto"}`}>{icon}</span>
              {open && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {open && (
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-semibold">
                {localStorage.getItem('userName')?.charAt(0) || 'A'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {localStorage.getItem('userName') || 'Admin'}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {localStorage.getItem('userRole') || 'admin'}
              </p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
