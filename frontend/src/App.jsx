import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Generate from './pages/Generate.jsx';
import ItineraryDetail from './pages/ItineraryDetail.jsx';
import Profile from './pages/Profile.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  return <div className="min-h-screen app-root"><Navbar /><Routes>
    <Route path="/" element={<Home />} /><Route path="/login" element={<Login />} /><Route path="/register" element={<Register />} />
    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
    <Route path="/generate" element={<ProtectedRoute><Generate /></ProtectedRoute>} />
    <Route path="/itineraries/:id" element={<ProtectedRoute><ItineraryDetail /></ProtectedRoute>} />
    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} /><Route path="*" element={<NotFound />} />
  </Routes><footer className="site-footer"><Link to="/" className="footer-brand">travora<span>.</span></Link><span>Go thoughtfully. Come back with stories.</span><span>© {new Date().getFullYear()} Travora</span></footer></div>;
}
export default App;
