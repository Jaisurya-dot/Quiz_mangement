import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import DashboardLayout from './pages/admin/Dashboard'
import Sidebar from './components/Sidebar'
import ExamsPage from './pages/admin/Exam'
import CreateExam from './pages/admin/CreateExamPortal'
import Homepage from './pages/Homepage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPages'
import ExamResults from './pages/admin/Results'
import Students from './pages/admin/Students'
import UserDashboard from './pages/user/UserDashboard'
import UserResults from './pages/user/UserResults'
import ReviewExam from './pages/user/ReviewExam'
import TakeExam from './pages/user/takeExam'

const App = () => {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <Routes>
        {/* Public Routes */}
        <Route path='/' element={<Homepage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/signup' element={<SignupPage />} />
        <Route path='/user' element={<UserDashboard />} />
        <Route path='/user/result' element={<UserResults />} />
        <Route path='/user/review' element={<ReviewExam />} />
        <Route path='/user/takeExam' element={<TakeExam />} />
        
        
        {/* Admin Routes with Sidebar */}
        <Route path='/admin' element={
          <>
            <Sidebar open={open} setOpen={setOpen} />
            <DashboardLayout open={open} setOpen={setOpen} />
          </>
        } />
        <Route path='/admin/Exam_Portal' element={
          <>
            <Sidebar open={open} setOpen={setOpen} />
            <ExamsPage open={open} setOpen={setOpen} />
          </>
        } />
        <Route path='/admin/Create_Exam' element={
          <>
            <Sidebar open={open} setOpen={setOpen} />
            <CreateExam />
          </>
        } />
        <Route path='/admin/students' element={
          <>
            <Sidebar open={open} setOpen={setOpen} />
            <Students open={open} />
          </>
        } />
        <Route path='/admin/results' element={
          <>
            <Sidebar open={open} setOpen={setOpen} />
            <ExamResults open={open} />
          </>


        } />


        
      </Routes>
    </div>
  )
}

export default App
