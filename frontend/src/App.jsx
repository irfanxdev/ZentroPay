import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import RoomDetail from './pages/RoomDetail';
import ProtectedRoute from './components/ProtectedRoute';

// Mock components for routes
const LandingPage = () => {
  return (
    <div className="min-h-screen relative flex items-center overflow-hidden">
      
        {/* Top-left corner */}
  {/* <div className="absolute top-0 left-0 w-[45vw] h-[55vh] bg-black 
    [clip-path:polygon(0%_0%,100%_0%,0%_70%)] z-0" /> */}
      {/* Black corner shape */}
    <div className="absolute bottom-0 right-0 w-[45vw] h-[55vh] bg-zinc-900 
  [clip-path:polygon(100%_30%,100%_100%,0%_100%)] z-0" />

      <div className="container mx-auto px-6 md:px-16 w-full relative z-10">
        
        {/* Header */}
        <header className="flex items-center justify-between py-6">
          <h1 className="text-2xl font-bold tracking-tight">
            EqualSplit
          </h1>

          <nav className="text-sm uppercase tracking-widest">
            Features
          </nav>
        </header>

        {/* Main Section */}
        <div className="flex flex-col items-center justify-center text-center mt-20">

          {/* CENTERED CONTENT */}
          <div className="w-full relative">
            
            {/* Glow effect */}
            <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px]" />

            <h2 className="text-6xl md:text-7xl font-bold leading-tight">
              Fair splits. 
              <div className="flex items-center justify-center gap-4 my-4">
                <div className="h-1 bg-red-500 flex-1 max-w-xs"></div>
                <span className="text-2xl md:text-3xl font-italic text-red-500 whitespace-nowrap italic">Resolve Conflict</span>
                <div className="h-1 bg-red-500 flex-1 max-w-xs"></div>
              </div>
              Better vibes.
            </h2>

            <p className="mt-8 text-gray-600 max-w-2xl mx-auto">
              Track shared expenses, split equally and know exactly who owes whom — no awkward money talks.
            </p>

            <div className="mt-10 flex gap-4 justify-center">
              <a href="/auth/login" className="px-8 py-3 bg-black text-white rounded-md font-medium">
                Login
              </a>
              <a href="/auth/signup" className="px-8 py-3 border rounded-md font-medium">
                Sign up
              </a>
            </div>
          </div>

        </div>

        {/* Footer */}
        <footer className="mt-16 text-xs text-gray-500">
          © 2026 EqualSplit. All rights reserved.
        </footer>

      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/signup" element={<Signup />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route
          path="/room/:id"
          element={
            <ProtectedRoute>
              <RoomDetail />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;