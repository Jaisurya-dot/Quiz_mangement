 import React, { useState } from "react";

export default function QuestionsForm() {
  const [questions, setQuestions] = useState([
    {
      questionText: "",
      points: 10,
      options: ["", ""],
      correctAnswer: ""
    }
  ]);

  const handleChange = (idx, field, value) => {
    const updated = [...questions];
    updated[idx][field] = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIdx, oIdx, value) => {
    const updated = [...questions];
    updated[qIdx].options[oIdx] = value;
    setQuestions(updated);
  };

  // Add a new option for a question
  const addOption = (qIdx) => {
    const updated = [...questions];
    updated[qIdx].options.push("");
    setQuestions(updated);
  };

  // Delete an option from a question
  const deleteOption = (qIdx, oIdx) => {
    const updated = [...questions];
    updated[qIdx].options.splice(oIdx, 1);
    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { questionText: "", points: 10, options: ["", ""], correctAnswer: "" }
    ]);
  };

  const deleteQuestion = (idx) => {
    setQuestions(questions.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    alert(JSON.stringify(questions, null, 2));
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow mt-4">
      <h2 className="text-2xl font-bold mb-4">Questions</h2>
      <p className="mb-4 text-gray-600">Add questions and their corresponding options.</p>
      {questions.map((q, qIdx) => (
        <div className="  p-4 mb-6  relative" key={qIdx}>
          <h3 className="font-bold mb-2">Question {qIdx + 1}</h3>
          <label className="block mb-2">Question Text</label>
          <input
            className="w-full mb-2 p-2 border rounded"
            value={q.questionText}
            onChange={(e) => handleChange(qIdx, "questionText", e.target.value)}
            placeholder="Enter question text"
          />
          <div className="flex gap-4 mb-2">
            <div className="flex-1">
              <label className="block mb-1">Points</label>
              <input
                type="number"
                min="1"
                className="w-full p-2 border rounded"
                value={q.points}
                onChange={(e) => handleChange(qIdx, "points", e.target.value)}
              />
            </div>
            <div className="flex-1">
              <label className="block mb-1">Correct Answer</label>
              <input
                className="w-full p-2 border rounded"
                value={q.correctAnswer}
                readOnly
                placeholder="Copy the correct option text here"
              />
            </div>
          </div>
          <div>
            <label className="block mb-1">Options</label>
            {q.options.map((opt, oIdx) => (
              <div key={oIdx} className="flex gap-2 mb-2 items-center">
                <input
                  className="flex-1 p-2 border rounded"
                  value={opt}
                  onChange={(e) => handleOptionChange(qIdx, oIdx, e.target.value)}
                  placeholder={`Option ${oIdx + 1}`}
                />
                {/* <button
                  type="button"
                  className="px-2 py-1 bg-blue-200 rounded hover:bg-blue-400"
                  onClick={() => handleChange(qIdx, "correctAnswer", opt)}
                  disabled={!opt}
                  title="Copy as correct answer"
                >
                  Copy
                </button> */}
                {q.options.length > 2 && (
                  <button
                    type="button"
                    className="px-2 py-1 bg-red-200 rounded hover:bg-red-400 text-red-800"
                    onClick={() => deleteOption(qIdx, oIdx)}
                    title="Delete option"
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              className="text-sm text-blue-600 underline"
              onClick={() => addOption(qIdx)}
            >
              Add Option
            </button>
          </div>
          {questions.length > 1 && (
            <button
              type="button"
              className="absolute top-2 right-2 text-red-500"
              onClick={() => deleteQuestion(qIdx)}
              title="Delete question"
            >
              &#128465;
            </button>
          )}
        </div>
      ))}
      <button
        type="button"
        className="mr-4 px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
        onClick={addQuestion}
      >
        + Add Question
      </button>
      <button
        type="button"
        className="mr-2 px-6 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
        onClick={handleSave}
      >
        Save Exam
      </button>
      <button
        type="button"
        className="px-6 py-2 rounded bg-white border hover:bg-gray-100"
        onClick={() => window.location.reload()}
      >
        Cancel
      </button>
    </div>
  );
}
