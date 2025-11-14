 import React, { useState, useRef, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { FiChevronDown } from "react-icons/fi";

// Dummy data
const students = ["Alex Johnson", "Maria Garcia"];
const performanceByStudent = {
  "Alex Johnson": [
    { date: "Oct 15", score: 57, exam: "Basic Algebra" },
    { date: "Oct 16", score: 100, exam: "Introduction to General Science" },
    { date: "Oct 23", score: 100, exam: "World History Midterm" }
  ],
  "Maria Garcia": [
    { date: "Oct 15", score: 85, exam: "World History Midterm" },
    { date: "Oct 23", score: 78, exam: "Introduction to General Science" }
  ]
};

const StudentPerformanceChart = ({ open }) => {
  const [selected, setSelected] = useState(students[0]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    if (showDropdown) {
      document.addEventListener("mousedown", handleClick);
    } else {
      document.removeEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [showDropdown]);

  const data = performanceByStudent[selected];

  return (
    <div
      className={`bg-white text-black rounded-xl shadow px-6 py-6 border border-gray-100   transition-all duration-300
        `}
    >
      <h2 className="text-3xl font-bold mb-1">Individual Student Performance</h2>
      <p className="text-blue-900 text-lg mb-6">
        Track the performance of individual students over time.
      </p>
      <div className="mb-8" ref={dropdownRef}>
        <div className="w-80 relative">
          <button
            type="button"
            className={`w-full flex items-center justify-between border-2 border-blue-200 rounded-lg px-4 py-3 text-lg font-medium bg-white focus:outline-none focus:border-blue-500 transition`}
            onClick={() => setShowDropdown(s => !s)}
            aria-haspopup="listbox"
            aria-expanded={showDropdown}
          >
            {selected}
            <FiChevronDown className="w-6 h-6" />
          </button>
          {showDropdown && (
            <div className="absolute left-0 right-0 z-10 mt-2 w-full bg-white rounded-lg shadow-lg border border-blue-100">
              {students.map((student) => (
                <div
                  key={student}
                  className={`px-4 py-3 cursor-pointer hover:bg-blue-100 ${student === selected ? "bg-blue-50" : ""}`}
                  onClick={() => {
                    setSelected(student);
                    setShowDropdown(false);
                  }}
                  role="option"
                  aria-selected={student === selected}
                >
                  {student}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="#eee" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickFormatter={t => `${t}%`} />
            <Tooltip
              wrapperStyle={{ outline: "none" }}
              contentStyle={{
                backgroundColor: "white",
                borderRadius: 12,
                boxShadow: "0 2px 8px rgba(56,128,255,0.12)"
              }}
              labelStyle={{ color: "black" }}
              formatter={(_, __, { payload }) =>
                [`Score: ${payload?.score ?? ""}%`, `Exam: ${payload?.exam ?? ""}`]
              }
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#60A5FA"
              strokeWidth={3}
              dot={{ r: 6, stroke: "#60A5FA", strokeWidth: 2, fill: "white" }}
              activeDot={{ r: 9, fill: "#60A5FA", stroke: "#2563EB", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StudentPerformanceChart;
