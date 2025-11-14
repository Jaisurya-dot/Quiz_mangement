import React, { useState } from "react";

const mcqData = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "London"],
    answer: "Paris"
  },
  {
    id: 2,
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    id: 3,
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Cascading Simple Sheets",
      "Cars SUVs Sailboats"
    ],
    answer: "Cascading Style Sheets"
  }
];

const TakeExam = () => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const handleOptionClick = (option) => setSelectedOption(option);

  const handleNext = () => {
    if (selectedOption === mcqData[current].answer) {
      setScore(score + 1);
    }
    setSelectedOption(null);
    if (current < mcqData.length - 1) {
      setCurrent(current + 1);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto p-8 bg-white rounded shadow mt-10">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Take Exam</h2>
      {!showScore ? (
        <>
          <div className="mb-6">
            <span className="text-lg">{mcqData[current].question}</span>
          </div>
          <div className="mb-6">
            {mcqData[current].options.map((option, idx) => (
              <button
                key={idx}
                className={`block w-full p-3 mb-2 border rounded cursor-pointer hover:bg-blue-100 ${
                  selectedOption === option ? "bg-blue-200" : ""
                }`}
                onClick={() => handleOptionClick(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            className="py-2 px-8 bg-blue-600 text-white rounded hover:bg-blue-800"
            onClick={handleNext}
            disabled={!selectedOption}
          >
            {current === mcqData.length - 1 ? "Submit" : "Next"}
          </button>
        </>
      ) : (
        <>
          <div className="text-xl font-semibold">Exam Complete!</div>
          <div className="mt-4">
            Your Score: <span className="font-bold">{score}</span> / {mcqData.length}
          </div>
        </>
      )}
    </div>
  );
};

export default TakeExam;
