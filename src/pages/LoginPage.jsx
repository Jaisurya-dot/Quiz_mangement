import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    // Simple demo login (replace with actual API call later)
    if (formData.email === 'admin@quizwhiz.com') {
      localStorage.setItem('userRole', 'admin');
      navigate('/admin');
    } else {
      localStorage.setItem('userRole', 'student');
      navigate('/user/dashboard');
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex bg-gray-100">
        {/* Left image */}
        <div className="hidden lg:block lg:w-1/2 relative">
          <img
            src="freelancer-with-glasses-casually-typing-laptop-keyboard-student-with-notebook-studying-remote-smiling-computer-screen-programmer-sitting-home-desk-sending-email-browsing-internet.jpg"
            alt="Learning"
            className="object-cover w-full h-full"
          />
          <span className="absolute top-4 left-4 font-semibold text-xl flex items-center gap-2 text-black bg-white bg-opacity-70 px-4 py-2 rounded">
            <img src="/Online learning illustration _ Free Vector_files/online-education-resources-vector-line-icon-online-learning-courses-distant-education-e-learning-tutorials_175838-3022.jpg" alt="QuizWhiz" className="w-6 h-6" />
            QuizWhiz
          </span>
        </div>

        {/* Login form section */}
        <div className="flex flex-col justify-center items-center w-full lg:w-1/2">
          <div className="bg-white shadow-md rounded-xl px-8 py-10 w-full max-w-md">
            <h2 className="text-2xl font-semibold mb-1">Welcome Back</h2>
            <p className="text-gray-600 mb-6 text-sm">
              Enter your email below to login to your account
            </p>
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="student@quizwhiz.com"
                />
              </div>
              <div className="mb-1 flex flex-col">
                <div className="flex justify-between items-center">
                  <label className="block text-gray-700 text-sm font-medium mb-1">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-black font-medium hover:underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-400 hover:bg-blue-500 text-white py-2 mt-5 rounded font-semibold transition"
              >
                Login
              </button>
            </form>
            <div className="mt-6 text-center text-sm text-gray-700">
              Don't have an account?
              <Link to="/signup" className="text-blue-600 ml-1 hover:underline">
                Sign up
              </Link>
            </div>
            <div className="mt-2 text-center text-xs text-gray-500">
              Hint: Use 'admin@quizwhiz.com' for admin access.
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default LoginPage;
