import React, { useState } from "react";
import { FiPlus, FiMoreHorizontal, FiEdit, FiTrash2, FiEye } from "react-icons/fi";
import { Link } from "react-router-dom";

// Dummy data
const exams = [
  {
    id: 1,
    title: "World History Midterm",
    questions: 3,
    submissions: 2,
    remaining: 0,
    createdBy: "Prof. Smith",
    dateCreated: "01/10/2023",
    status: "Active"
  },
  {
    id: 2,
    title: "Introduction to General Science",
    questions: 4,
    submissions: 2,
    remaining: 0,
    createdBy: "Dr. Johnson",
    dateCreated: "05/10/2023",
    status: "Active"
  },
  {
    id: 3,
    title: "Basic Algebra",
    questions: 2,
    submissions: 1,
    remaining: 1,
    createdBy: "Prof. Williams",
    dateCreated: "10/10/2023",
    status: "Draft"
  },
];

const ExamsPage = ({ open }) => {
  const [activeMenu, setActiveMenu] = useState(null);

  return (
    <div className={`min-h-screen text-black bg-gray-100 transition-all duration-300 ${open ? "ml-64" : "ml-16"} p-6`}>
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Exams</h1>
            <p className="text-gray-600 text-lg mt-2">Manage and create exams for your students.</p>
          </div>
          <Link to='/admin/Create_Exam'>
            <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium shadow-sm transition-colors">
              <FiPlus className="text-xl" />
              Create New Exam
            </button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Exams</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{exams.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Active Exams</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {exams.filter(e => e.status === 'Active').length}
              </p>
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
              <p className="text-gray-600 text-sm font-medium">Total Submissions</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {exams.reduce((sum, exam) => sum + exam.submissions, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Table card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">All Exams</h2>
          <p className="text-gray-600 mt-1 text-base">A list of all exams in the system.</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="text-gray-700 bg-gray-50 text-left text-sm border-b border-gray-200">
                <th className="py-4 px-4 font-semibold">Title</th>
                <th className="py-4 px-4 font-semibold">Questions</th>
                <th className="py-4 px-4 font-semibold">Submissions</th>
                <th className="py-4 px-4 font-semibold">Created By</th>
                <th className="py-4 px-4 font-semibold">Date Created</th>
                <th className="py-4 px-4 font-semibold">Status</th>
                <th className="py-4 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {exams.map((exam) => (
                <tr className="border-b border-gray-100 hover:bg-blue-50 transition-colors text-base" key={exam.id}>
                  <td className="py-4 px-4">
                    <div className="font-medium text-gray-900">{exam.title}</div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center justify-center bg-gray-100 border border-gray-200 rounded-full px-3 py-1 font-semibold text-blue-700 text-sm">
                      {exam.questions}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-gray-700">
                      <span className="font-medium">{exam.submissions}</span> submitted
                      {exam.remaining > 0 && (
                        <span className="text-orange-600 ml-2">{exam.remaining} remaining</span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-700">{exam.createdBy}</td>
                  <td className="py-4 px-4 text-gray-700">{exam.dateCreated}</td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                      exam.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {exam.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="relative">
                      <button 
                        onClick={() => setActiveMenu(activeMenu === exam.id ? null : exam.id)}
                        className="p-2 rounded-lg hover:bg-blue-100 transition-colors"
                      >
                        <FiMoreHorizontal className="text-xl text-gray-600" />
                      </button>
                      {activeMenu === exam.id && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-left text-sm">
                            <FiEye className="text-blue-600" />
                            <span>View Details</span>
                          </button>
                          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-left text-sm">
                            <FiEdit className="text-green-600" />
                            <span>Edit</span>
                          </button>
                          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-left text-sm text-red-600">
                            <FiTrash2 />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Showing <span className="font-medium">1</span> to <span className="font-medium">{exams.length}</span> of{" "}
            <span className="font-medium">{exams.length}</span> results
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
      </div>
    </div>
  );
};

export default ExamsPage;
