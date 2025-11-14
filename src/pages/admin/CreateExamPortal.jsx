import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import ExamDetail from '../../components/ExamDetail'
import QuestionCreate from '../../components/QuestionCreate'

const CreateExam = () => {
  return (
    <div className="min-h-screen bg-gray-100 ml-16 md:ml-64 transition-all duration-300">
      <div className="p-6 max-w-5xl mx-auto space-y-6">
        {/* Exam Details Component */}
        <ExamDetail />
        {/* Questions Component */}
        <QuestionCreate />
      </div>
    </div>
  )
}

export default CreateExam
