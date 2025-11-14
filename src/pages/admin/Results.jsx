import React, { useState } from "react";
import { FiFilter, FiDownload, FiSearch } from "react-icons/fi";

// Sample Data
const submissions = [
  { id: 1, student: "Maria Garcia", email: "maria@example.com", exam: "Introduction to General Science", score: "30 / 40", percentage: 75, date: "28/10/2023", status: "Pass" },
  { id: 2, student: "Alex Johnson", email: "student@quizwhiz.com", exam: "Basic Algebra", score: "20 / 20", percentage: 100, date: "23/10/2023", status: "Pass" },
  { id: 3, student: "Alex Johnson", email: "student@quizwhiz.com", exam: "Introduction to General Science", score: "40 / 40", percentage: 100, date: "16/10/2023", status: "Pass" },
  { id: 4, student: "Maria Garcia", email: "maria@example.com", exam: "World History Midterm", score: "35 / 35", percentage: 100, date: "15/10/2023", status: "Pass" },
  { id: 5, student: "Alex Johnson", email: "student@quizwhiz.com", exam: "World History Midterm", score: "20 / 35", percentage: 57, date: "15/10/2023", status: "Pass" }
];

const exams = [
  "All Exams",
  ...Array.from(new Set(submissions.map(sub => sub.exam)))
];

// Simple date formatting (dd/mm/yyyy)
function formatDate(date) {
  if (!date) return "";
  const d = new Date(date);
  return d.toLocaleDateString('en-GB');
}

export default function ExamResults({ open }) {
  const [selectedExam, setSelectedExam] = useState("All Exams");
  const [selectedDate, setSelectedDate] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showExamDropdown, setShowExamDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Filtering logic
  const filtered = submissions.filter(sub => (
    (selectedExam === "All Exams" || sub.exam === selectedExam) &&
    (!selectedDate || sub.date === formatDate(selectedDate)) &&
    (sub.student.toLowerCase().includes(searchTerm.toLowerCase()) || 
     sub.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
     sub.exam.toLowerCase().includes(searchTerm.toLowerCase()))
  ));

  // Calculate stats
  const avgScore = filtered.length > 0 
    ? (filtered.reduce((sum, sub) => sum + sub.percentage, 0) / filtered.length).toFixed(1)
    : 0;

  return (
    <div className={`min-h-screen bg-gray-100 transition-all duration-300 ${open ? "ml-64" : "ml-16"} p-6`}>
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Exam Results</h1>
            <p className="text-gray-600 text-lg mt-2">View and analyze student performance across all exams.</p>
          </div>
          {/* <button className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium shadow-sm">
            <FiDownload />
            Export Results
          </button> */}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Submissions</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{filtered.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Average Score</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{avgScore}%</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pass Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {filtered.length > 0 ? ((filtered.filter(s => s.percentage >= 60).length / filtered.length) * 100).toFixed(0) : 0}%
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Unique Students</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {new Set(filtered.map(s => s.email)).size}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">All Submissions</h2>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full lg:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Exam Dropdown */}
            <div className="relative w-full sm:w-52">
              <button 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white text-left focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-between"
                onClick={() => setShowExamDropdown(!showExamDropdown)}
              >
                <span className="truncate">{selectedExam}</span>
                <span className="ml-2">&#9662;</span>
              </button>
              {showExamDropdown && (
                <div className="absolute w-full z-10 bg-white border border-gray-200 rounded-lg mt-1 max-h-48 overflow-y-auto shadow-lg">
                  {exams.map(exam => (
                    <div
                      key={exam}
                      onClick={() => {
                        setSelectedExam(exam);
                        setShowExamDropdown(false);
                      }}
                      className={`px-4 py-2 cursor-pointer hover:bg-blue-50 ${selectedExam === exam ? "bg-blue-100 text-blue-700 font-medium" : ""}`}
                    >
                      {exam}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Date Picker */}
            <div className="relative w-full sm:w-48">
              <button
                className={`w-full border border-gray-300 rounded-lg px-4 py-2 ${selectedDate ? "bg-blue-50" : "bg-white"} text-left focus:outline-none focus:ring-2 focus:ring-blue-500`}
                onClick={() => setShowDatePicker(!showDatePicker)}
              >
                <span role="img" aria-label="calendar" className="mr-2">📅</span>
                {selectedDate ? formatDate(selectedDate) : "Pick a date"}
              </button>
              {showDatePicker && (
                <input
                  type="date"
                  className="absolute w-full left-0 mt-1 border border-gray-300 rounded-lg bg-white p-2 shadow-lg z-10"
                  onChange={e => {
                    setSelectedDate(e.target.value);
                    setShowDatePicker(false);
                  }}
                  onBlur={() => setShowDatePicker(false)}
                />
              )}
            </div>

            {(selectedExam !== "All Exams" || selectedDate || searchTerm) && (
              <button
                onClick={() => {
                  setSelectedExam("All Exams");
                  setSelectedDate("");
                  setSearchTerm("");
                }}
                className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors whitespace-nowrap"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Student</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Exam</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Score</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Percentage</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((sub) => (
                <tr key={sub.id} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="font-medium text-gray-900">{sub.student}</div>
                    <div className="text-sm text-gray-500">{sub.email}</div>
                  </td>
                  <td className="px-4 py-4 text-gray-700">{sub.exam}</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800">
                      {sub.score}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${sub.percentage >= 80 ? 'bg-green-500' : sub.percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${sub.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-700">{sub.percentage}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                      sub.percentage >= 60 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {sub.percentage >= 60 ? 'Pass' : 'Fail'}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-gray-700">{sub.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-gray-500 text-center my-12">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-lg font-medium">No submissions found.</p>
              <p className="text-sm mt-1">Try adjusting your filters</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {filtered.length > 0 && (
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Showing <span className="font-medium">{filtered.length}</span> of{" "}
              <span className="font-medium">{submissions.length}</span> results
            </p>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                Previous
              </button>
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium">
                1
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
