 import React from "react";
import { MdBarChart, MdGroup, MdInsertDriveFile } from "react-icons/md";

const stats = [
  {
    title: "Total Exams",
    value: 3,
    change: "+2 since last month",
    icon: <MdBarChart size={28} className="text-blue-900" />,
  },
  {
    title: "Active Students",
    value: 2,
    change: "+10 since last month",
    icon: <MdGroup size={28} className="text-blue-900" />,
  },
  {
    title: "Total Submissions",
    value: 5,
    change: "+50 this week",
    icon: <MdInsertDriveFile size={28} className="text-blue-900" />,
  },
];

const StatCards = ({ open }) => (
  <div
    className={`flex flex-col md:flex-row gap-4 p-6 bg-gray-100 w-full  `}
  >
    {stats.map((stat, idx) => (
      <div
        key={idx}
        className={`flex-1  bg-white rounded-xl shadow border  ${
      open ? "relative left-65 -w-[30px]" : "relative left-15  max-w-md min-w-[260px]"
    } border-gray-100 px-8 py-8 flex flex-col justify-between transition-all duration-300 `}
      >
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-medium text-gray-700">{stat.title}</h3>
            <p className="text-3xl font-bold text-black mt-2">{stat.value}</p>
            <p className="text-sm mt-2 text-blue-900">{stat.change}</p>
          </div>
          <div>{stat.icon}</div>
        </div>
      </div>
    ))}
  </div>
);

export default StatCards;
