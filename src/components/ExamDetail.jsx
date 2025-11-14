import React, { useState } from 'react'

const ExamDetail = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: 60,
    totalMarks: 100,
    passingMarks: 40
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Exam Details</h2>
        <p className="text-gray-600">Provide the title and description for the new exam.</p>
      </div>

      <div className="space-y-6">
        <div>
          <label htmlFor="title" className="block font-medium text-gray-900 mb-2">
            Exam Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., World History Midterm"
            className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label htmlFor="description" className="block font-medium text-gray-900 mb-2">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="A brief overview of the exam content and objectives..."
            rows={4}
            className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label htmlFor="duration" className="block font-medium text-gray-900 mb-2">
              Duration (minutes)
            </label>
            <input
              id="duration"
              name="duration"
              type="number"
              value={formData.duration}
              onChange={handleChange}
              min="1"
              className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label htmlFor="totalMarks" className="block font-medium text-gray-900 mb-2">
              Total Marks
            </label>
            <input
              id="totalMarks"
              name="totalMarks"
              type="number"
              value={formData.totalMarks}
              onChange={handleChange}
              min="1"
              className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label htmlFor="passingMarks" className="block font-medium text-gray-900 mb-2">
              Passing Marks
            </label>
            <input
              id="passingMarks"
              name="passingMarks"
              type="number"
              value={formData.passingMarks}
              onChange={handleChange}
              min="1"
              max={formData.totalMarks}
              className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-6 pt-4">
          <label className="flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="ml-3 text-gray-700 font-medium">Randomize Questions</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="ml-3 text-gray-700 font-medium">Show Results Immediately</span>
          </label>
        </div>
      </div>
    </div>
  );
}

export default ExamDetail
