import React from 'react'
import Card from '../components/Card'
import { FeatureGrid } from '../components/feature'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <Card
        heading={"Smarter Quizzes, Brighter Minds"}
        paragraph1={"QuizWhiz is the ultimate platform for creating, sharing, and taking quizzes. Empower learning with automated grading, progress tracking, and AI-powered insights."}
        paragraph2={"Join thousands of educators and students transforming how they teach and learn with our comprehensive quiz management system."}
        imageSrc="https://img.freepik.com/free-photo/silhouette-confident-businesspeople_1098-1768.jpg?uid=R113708060&ga=GA1.1.574525859.1722267109&semt=ais_hybrid&w=740"
        imageAlt="Students learning together"
        bgClass="bg-gradient-to-br from-blue-50 via-white to-purple-50"
        reverseLayout={false}
        button={'Get Started Free'}
        link={'/signup'}
        secondaryButton={'Learn More'}
        secondaryButtonLink={'/home'}
        theme="blue"
        badge="🎓 Trusted by 10,000+ Students"
        stats={[
          { number: '10K+', label: 'Active Users' },
          { number: '50K+', label: 'Quizzes Created' },
          { number: '98%', label: 'Success Rate' }
        ]}
      />

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-bold text-gray-900 mb-4'>
              Everything You Need to Succeed
            </h2>
            <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
              From effortless exam creation to insightful analytics, QuizWhiz provides all the tools for a better learning experience.
            </p>
          </div>
          <FeatureGrid />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Create Your Quiz</h3>
              <p className="text-gray-600">
                Design custom quizzes with multiple question types, time limits, and difficulty levels in minutes.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Share & Collaborate</h3>
              <p className="text-gray-600">
                Easily share quizzes with students via link or email. Track participation in real-time.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Analyze Results</h3>
              <p className="text-gray-600">
                Get detailed analytics and insights to identify strengths and areas for improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Learning Experience?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of educators and students who are already using QuizWhiz to achieve better results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
              Start Free Trial
            </Link>
            <Link to="/login" className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Homepage
