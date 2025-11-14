import React from "react";

// Define features as an array of objects for easy mapping/reuse
export const features= [
  {
    title: "Exam Creation",
    description:
      "Admins and teachers can easily create and manage exams with various question types and automatic grading.",
  },
  {
    title: "Seamless Exam Taking",
    description:
      "A clean, intuitive interface for students to take exams on any device, anywhere.",
  },
  {
    title: "Progress Tracking",
    description:
      "Visualize student performance with detailed reports and analytics to track progress over time.",
  },
  {
    title: "Role-Based Access",
    description:
      "Secure authentication for Admins/Teachers and Students, ensuring data privacy and integrity.",
  },
  {
    title: "Automated Grading",
    description:
      "Instant feedback for students with automated scoring, saving teachers valuable time.",
  },
  {
    title: "AI Proctoring",
    description:
      "Optional AI-powered tools to ensure exam integrity and verify student identity.",
  },
];

export const FeatureGrid = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-10 ">
    {features.map((feature, idx) => (
      <div
        key={idx}
        className="bg-white shadow-md border-1 rounded-xl p-6 flex flex-col justify-between hover:shadow-lg transition"
      >
        <h3 className="font-semibold text-xl mb-2">{feature.title}</h3>
        <p className="text-gray-600">{feature.description}</p>
      </div>
    ))}
  </div>
);

 
