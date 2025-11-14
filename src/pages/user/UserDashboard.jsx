import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiFileText, FiAward, FiTrendingUp, FiSearch } from 'react-icons/fi';

 
const availableExams = [
  {
    id: 1,
    title: "World History Midterm",
    description: "Test your knowledge of world history from ancient civilizations to modern times.",
    questions: 35,
    duration: 60,
    totalMarks: 35,
    difficulty: "Medium",
    status: "available",
    createdBy: "Prof. Smith",
    attempts: 0
  },
  {
    id: 2,
    title: "Introduction to General Science",
    description: "Cover fundamental concepts in physics, chemistry, and biology.",
    questions: 40,
    duration: 45,
    totalMarks: 40,
    difficulty: "Easy",
    status: "available",
    createdBy: "Dr. Johnson",
    attempts: 1
  },
  {
    id: 3,
    title: "Basic Algebra",
    description: "Evaluate your understanding of algebraic equations and problem solving.",
    questions: 20,
    duration: 30,
    totalMarks: 20,
    difficulty: "Easy",
    status: "available",
    createdBy: "Prof. Williams",
    attempts: 0
  }
];

const recentResults = [
  { exam: "Introduction to General Science", score: 40, total: 40, percentage: 100, date: "16/10/2023" },
  { exam: "World History Midterm", score: 20, total: 35, percentage: 57, date: "15/10/2023" }
];

const UserDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const userName = localStorage.getItem('userName') || 'Student';

  const filteredExams = availableExams.filter(exam =>
    exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    exam.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const avgScore = recentResults.length > 0
    ? (recentResults.reduce((sum, r) => sum + r.percentage, 0) / recentResults.length).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                Welcome, {userName}! 👋
              </h1>
              <p className="text-gray-600 mt-2 text-lg">
                Ready to challenge yourself with new exams?
              </p>
            </div>
            <Link to="/user/result" className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium shadow-sm">
              View My Results
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Available Exams</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{availableExams.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FiFileText className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Completed</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{recentResults.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <FiAward className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Average Score</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{avgScore}%</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <FiTrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Time Spent</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">3.5h</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <FiClock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for exams by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
            />
          </div>
        </div>

        {/* Available Exams */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Exams</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExams.map((exam) => (
              <div key={exam.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-shadow overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900 flex-1 mr-2">
                      {exam.title}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(exam.difficulty)}`}>
                      {exam.difficulty}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {exam.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FiFileText className="w-4 h-4" />
                      <span>{exam.questions} Questions</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FiClock className="w-4 h-4" />
                      <span>{exam.duration} Minutes</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FiAward className="w-4 h-4" />
                      <span>{exam.totalMarks} Marks</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="text-xs text-gray-500">
                      By {exam.createdBy}
                      {exam.attempts > 0 && (
                        <span className="ml-2 text-blue-600">• {exam.attempts} attempt(s)</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  {exam.attempts === 0 ? (
                    <Link
                      // to={`/user/exam/${exam.id}`}
                      to={'/user/takeExam'}
                      className="block w-full text-center px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                    >
                      Start Exam
                    </Link>
                  ) : (
                    <div className="flex gap-2">
                      <Link
                        to={`/user/exam/${exam.id}`}
                        className="flex-1 text-center px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                      >
                        Retake
                      </Link>
                      <Link
                        to={`/user/results/${exam.id}`}
                        className="flex-1 text-center px-4 py-3 border-2 border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition-colors font-medium"
                      >
                        View Result
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredExams.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-lg font-medium text-gray-900">No exams found</p>
              <p className="text-sm text-gray-600 mt-1">Try adjusting your search</p>
            </div>
          )}
        </div>

        {/* Recent Results */}
        {recentResults.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Recent Results</h2>
              <Link to="/user/results" className="text-blue-600 hover:text-blue-700 font-medium">
                View All →
              </Link>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Exam</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Score</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Percentage</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                      <th className="px-6 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentResults.map((result, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-gray-900 font-medium">{result.exam}</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800">
                            {result.score} / {result.total}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${result.percentage >= 80 ? 'bg-green-500' : result.percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                style={{ width: `${result.percentage}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-700">{result.percentage}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{result.date}</td>
                        <td className="px-6 py-4">
                          <Link
                            to={`/user/review/${idx}`}
                            className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                          >
                            Review →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
