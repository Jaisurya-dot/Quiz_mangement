import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  ResponsiveContainer
} from "recharts";

// Dummy data
const overallGrowthData = [
  { date: "Oct 15", avgScore: 77 },
  { date: "Oct 16", avgScore: 100 },
  { date: "Oct 23", avgScore: 100 },
  { date: "Oct 28", avgScore: 75 },
  { date: "Oct 29", avgScore: 74 },
  { date: "Oct 30", avgScore: 71 },
  { date: "Nov 29", avgScore: 73 },
  { date: "Nov 30", avgScore: 71 },
];

const scoreDistributionData = [
  { range: "0-20%", count: 0 },
  { range: "21-40%", count: 0 },
  { range: "41-60%", count: 1 },
  { range: "61-80%", count: 1 },
  { range: "81-100%", count: 3 },
];

const ChartPanel = ({ open }) => (
  <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 p-4 transition-all duration-300  `}>
    {/* Overall Growth Card */}
    <div className="bg-white rounded-xl shadow p-6 border border-gray-100">
      <h2 className="text-2xl font-bold mb-1">Overall Growth</h2>
      <p className="text-blue-900 text-base mb-4">Average exam scores over the last month.</p>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={overallGrowthData}>
            <CartesianGrid stroke="#eee" />
            <XAxis dataKey="date" />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickFormatter={t => `${t}%`}
            />
            <RechartsTooltip
              wrapperStyle={{ outline: "none" }}
              contentStyle={{
                backgroundColor: "white",
                borderRadius: 0,
                boxShadow: "0 2px 8px rgba(56,128,255,0.12)"
              }}
              labelStyle={{ color: "black" }}
              formatter={(value) => [`Avg. Score`, value]}
            />
            <Line
              type="monotone"
              dataKey="avgScore"
              stroke="#60A5FA"
              strokeWidth={3}
              dot={{ r: 6, stroke: "#60A5FA", strokeWidth: 2, fill: "white" }}
              activeDot={{ r: 9, fill: "#60A5FA", stroke: "#2563EB", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
    {/* Score Distribution Card */}
    <div className="bg-white rounded-xl shadow p-6 border border-gray-100">
      <h2 className="text-2xl font-bold mb-1">Score Distribution</h2>
      <p className="text-blue-900 text-base mb-4">
        Score distribution for recent submissions.
      </p>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={scoreDistributionData}>
            <CartesianGrid stroke="#eee" />
            <XAxis dataKey="range" />
            <YAxis domain={[0, 3]} ticks={[0, 0.75, 1.5, 2.25, 3]} />
            <RechartsTooltip
              
              contentStyle={{
                backgroundColor: "white",
                borderRadius: 5,
                boxShadow: "0 2px 8px rgba(56,128,255,0.12)"
              }}
              labelStyle={{ color: "black" }}
              formatter={(value) => [`Count`, value]}
            />
            <Bar
              dataKey="count"
              fill="#60A5FA"
              barSize={48}
              radius={[8, 8, 0, 0]}
              className="transition-transform duration-200   cursor-pointer"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default ChartPanel;
