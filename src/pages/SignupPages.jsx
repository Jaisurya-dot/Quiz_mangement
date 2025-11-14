import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SignupPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    // Simple demo signup (replace with actual API call later)
    localStorage.setItem('userRole', formData.role);
    localStorage.setItem('userName', formData.name);
    
    // Navigate based on role
    if (formData.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/user/dashboard');
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex text-black bg-gray-100">
        {/* Left image */}
        <div className="hidden lg:block lg:w-1/2 relative">
          <img
            src="freelancer-with-glasses-casually-typing-laptop-keyboard-student-with-notebook-studying-remote-smiling-computer-screen-programmer-sitting-home-desk-sending-email-browsing-internet.jpg"
            alt="Learning"
            className="object-cover w-full h-full"
          />
          <span className="absolute top-4 left-4 font-semibold text-xl flex items-center gap-2 text-black bg-white bg-opacity-70 px-4 py-2 rounded">
            <img src="freelancer-with-glasses-casually-typing-laptop-keyboard-student-with-notebook-studying-remote-smiling-computer-screen-programmer-sitting-home-desk-sending-email-browsing-internet.jpg" alt="QuizWhiz" className="w-6 h-6" />
            QuizWhiz
          </span>
        </div>

        {/* Form section */}
        <div className="flex flex-col justify-center items-center w-full lg:w-1/2">
          <div className="bg-white shadow-md rounded-xl px-8 py-10 w-full max-w-md">
            <h2 className="text-2xl font-semibold mb-1">Create an Account</h2>
            <p className="text-gray-600 mb-6 text-sm">
              Enter your information to create a new QuizWhiz account
            </p>
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="John Doe"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="m@example.com"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter password (min 6 characters)"
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Role
                </label>
                <div className="flex gap-4">
                  <label className="inline-flex items-center cursor-pointer">
                    <input 
                      type="radio" 
                      name="role" 
                      value="student" 
                      checked={formData.role === 'student'}
                      onChange={handleChange}
                      className="accent-blue-600" 
                    />
                    <span className="ml-2">Student</span>
                  </label>
                  <label className="inline-flex items-center cursor-pointer">
                    <input 
                      type="radio" 
                      name="role" 
                      value="admin" 
                      checked={formData.role === 'admin'}
                      onChange={handleChange}
                      className="accent-blue-600" 
                    />
                    <span className="ml-2">Admin / Teacher</span>
                  </label>
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-400 hover:bg-blue-500 text-white py-2 rounded font-semibold transition"
              >
                Create an account
              </button>
            </form>
            <div className="mt-6 text-center text-sm text-gray-700">
              Already have an account?
              <Link to="/login" className="text-blue-600 ml-1 hover:underline">
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SignupPage;
