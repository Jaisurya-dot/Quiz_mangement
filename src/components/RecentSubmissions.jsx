 import { FiExternalLink } from "react-icons/fi";

const data = [
  {
    students: "Maria Garcia",
    exam: "Introduction to General Science",
    score: "30 / 40",
    date: "10/28/2023",
  },
  {
    students: "Alex Johnson",
    exam: "Basic Algebra",
    score: "20 / 20",
    date: "10/23/2023",
  },
  {
    students: "Alex Johnson",
    exam: "Introduction to General Science",
    score: "40 / 40",
    date: "10/16/2023",
  },
  {
    students: "Maria Garcia",
    exam: "World History Midterm",
    score: "35 / 35",
    date: "10/15/2023",
  },
  {
    students: "Alex Johnson",
    exam: "World History Midterm",
    score: "20 / 35",
    date: "10/15/2023",
  },
];

const RecentSubmissions = ({ open }) => (
  <div className={`bg-white rounded-xl shadow p-6 m-4 max-w-9xl border border-gray-200 transition-all duration-300 text-black
    `}>
    <div className="flex justify-between items-center mb-2">
      <div>
        <h2 className="text-2xl font-bold">Recent Submissions</h2>
        <p className="text-blue-900 text-base mt-1">
          An overview of the latest exams taken by students.
        </p>
      </div>
      <button
        className="flex items-center gap-1 bg-blue-400 hover:bg-blue-500 text-white px-5 py-2 rounded-lg transition text-lg font-medium"
      >
        View All <FiExternalLink />
      </button>
    </div>
    <div className="overflow-x-auto mt-4">
      <table className="min-w-full text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-6 py-4 text-base font-medium text-gray-800">Student</th>
            <th className="px-6 py-4 text-base font-medium text-gray-800">Exam</th>
            <th className="px-6 py-4 text-base font-medium text-gray-800">Score</th>
            <th className="px-6 py-4 text-base font-medium text-gray-800">Date</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr className="border-b" key={idx}>
              <td className="px-6 py-4">{row.students}</td>
              <td className="px-6 py-4">{row.exam}</td>
              <td className="px-6 py-4">
                <span className="bg-green-500 text-green-900 font-semibold px-4 py-1 rounded-full text-sm">
                  {row.score}
                </span>
              </td>
              <td className="px-6 py-4">{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default RecentSubmissions;
