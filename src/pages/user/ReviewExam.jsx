import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiCheck, FiX, FiAward, FiClock } from 'react-icons/fi';

const ReviewExam = () => {
  const location = useLocation();
  const { score, totalMarks, percentage, answers, questions, examTitle } = location.state || {};

  if (!location.state) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No result data available</h2>
          <Link to="/user" className="text-blue-600 hover:text-blue-700">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const correctAnswers = questions?.filter(q => answers[q.id] === q.correctAnswer).length || 0;
  const incorrectAnswers = questions?.length - correctAnswers - (questions?.length - Object.keys(answers).length);
  const unanswered = questions?.length - Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{examTitle}</h1>
              <p className="text-gray-600 mt-2">Exam Review & Analysis</p>
            </div>
            <Link
              to="/user/result"
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Back to Results
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Score Summary */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 mb-8 text-white">
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div>
              <p className="text-blue-100 text-sm font-medium mb-2">Your Score</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold">{score}</span>
                <span className="text-2xl text-blue-100">/ {totalMarks}</span>
              </div>
              <p className="text-xl mt-2 font-semibold">{percentage}%</p>
            </div>

            <div className="flex gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mb-2">
                  <FiCheck className="w-8 h-8" />
                </div>
                <p className="text-sm text-blue-100">Correct</p>
                <p className="text-2xl font-bold">{correctAnswers}</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-400 rounded-full flex items-center justify-center mb-2">
                  <FiX className="w-8 h-8" />
                </div>
                <p className="text-sm text-blue-100">Incorrect</p>
                <p className="text-2xl font-bold">{incorrectAnswers}</p>
              </div>
              {unanswered > 0 && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-2">
                    <FiClock className="w-8 h-8" />
                  </div>
                  <p className="text-sm text-blue-100">Skipped</p>
                  <p className="text-2xl font-bold">{unanswered}</p>
                </div>
              )}
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-2">
                <FiAward className="w-12 h-12 text-blue-600" />
              </div>
              <p className="text-sm text-blue-100">Status</p>
              <p className="text-xl font-bold">
                {parseFloat(percentage) >= 60 ? 'PASSED' : 'FAILED'}
              </p>
            </div>
          </div>
        </div>

        {/* Questions Review */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Answer Review</h2>
          
          {questions?.map((q, idx) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;
            const isUnanswered = !userAnswer;

            return (
              <div
                key={q.id}
                className={`bg-white rounded-xl shadow-sm border-2 p-6 ${
                  isUnanswered
                    ? 'border-yellow-200'
                    : isCorrect
                    ? 'border-green-200'
                    : 'border-red-200'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 flex-1">
                    <span className="text-gray-500">Q{idx + 1}.</span> {q.question}
                  </h3>
                  <div className="flex items-center gap-2 ml-4">
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                      {q.points} pts
                    </span>
                    {isUnanswered ? (
                      <span className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                        <FiClock className="w-5 h-5 text-yellow-600" />
                      </span>
                    ) : isCorrect ? (
                      <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <FiCheck className="w-5 h-5 text-green-600" />
                      </span>
                    ) : (
                      <span className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                        <FiX className="w-5 h-5 text-red-600" />
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  {q.options.map((option, optIdx) => {
                    const isUserAnswer = userAnswer === option;
                    const isCorrectAnswer = q.correctAnswer === option;

                    return (
                      <div
                        key={optIdx}
                        className={`p-4 rounded-lg border-2 ${
                          isCorrectAnswer
                            ? 'border-green-500 bg-green-50'
                            : isUserAnswer && !isCorrect
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`font-medium ${
                            isCorrectAnswer ? 'text-green-900' : 
                            isUserAnswer && !isCorrect ? 'text-red-900' : 
                            'text-gray-700'
                          }`}>
                            {option}
                          </span>
                          {isCorrectAnswer && (
                            <span className="flex items-center gap-1 text-green-700 text-sm font-medium">
                              <FiCheck className="w-4 h-4" />
                              Correct Answer
                            </span>
                          )}
                          {isUserAnswer && !isCorrect && (
                            <span className="flex items-center gap-1 text-red-700 text-sm font-medium">
                              <FiX className="w-4 h-4" />
                              Your Answer
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {isUnanswered && (
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800 font-medium">
                      ⚠️ You did not answer this question
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="mt-8 flex gap-4 justify-center">
          <Link
            to="/user/dashboard"
            className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
          >
            Browse More Exams
          </Link>
          <Link
            to="/user/results"
            className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            View All Results
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ReviewExam;
