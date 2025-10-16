import React, { useState } from 'react';
// We only need Routes, Route, and Link now, as the root router is assumed to be handled externally.
import { Routes, Route, Link } from 'react-router-dom'; 

// ----------------------------------------------------
// 1. StudentForm Component (The routed component)
// ----------------------------------------------------
const StudentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    age : '',
    class: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Student Data Submitted:', formData);
    
    // Simple confirmation message instead of alert()
    setMessage(`✅ Successfully registered ${formData.name}! (Age: ${formData.age}, Class: ${formData.class})`);
    
    // Optionally reset form
    setFormData({ name: '', age: '', class: '' });
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-xl rounded-xl">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-6 border-b pb-2">
        Student Registration
      </h2>
      
      {message && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Student Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
            placeholder="E.g., Jane Doe"
          />
        </div>

        {/* Age Field */}
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
            Age
          </label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
            min="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
            placeholder="E.g., 16"
          />
        </div>

        {/* Class Field */}
        <div>
          <label htmlFor="class" className="block text-sm font-medium text-gray-700 mb-1">
            Class/Grade Level
          </label>
          <input
            type="text"
            id="class"
            name="class"
            value={formData.class}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
            placeholder="E.g., 10th Grade"
          />
        </div>
        
        <button 
          type="submit" 
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
        >
          Register Student
        </button>
      </form>
    </div>
  );
};

// ----------------------------------------------------
// 2. Home Component (Placeholder)
// ----------------------------------------------------
const Home = () => (
  <div className="p-8 text-center bg-gray-50 rounded-xl shadow-inner">
    <h1 className="text-4xl font-light text-gray-800 mb-4">
      Welcome to the Student Application Dashboard
    </h1>
    <p className="text-lg text-gray-600">
      Navigate to the **Student Form** using the link above to register a new student.
    </p>
  </div>
);

// ----------------------------------------------------
// 3. App Component (Contains the Routes)
// FIX: Removed BrowserRouter to solve the console error.
// ----------------------------------------------------
const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center text-xl font-bold text-indigo-600">
                Student Portal
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <Link 
                  to="/" 
                  className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition duration-150"
                >
                  Home
                </Link>
                <Link 
                  to="/studentform" 
                  className="border-indigo-500 text-indigo-600 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                >
                  Student Form
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Route Content Area */}
      <main className="py-10">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <Routes>
            {/* Route for the Home page */}
            <Route path="/" element={<Home />} />
            
            {/* The requested route rendering the StudentForm component */}
            <Route 
              path="/studentform" 
              element={<StudentForm />} 
            />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
