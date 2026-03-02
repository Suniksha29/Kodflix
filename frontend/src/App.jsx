import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      {/* Additional routes for different sections */}
      <Route
        path="/dashboard/home"
        element={
          <ProtectedRoute>
            <Dashboard activeSection="home" />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/tv-shows"
        element={
          <ProtectedRoute>
            <Dashboard activeSection="tv" />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/movies"
        element={
          <ProtectedRoute>
            <Dashboard activeSection="movies" />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/new-popular"
        element={
          <ProtectedRoute>
            <Dashboard activeSection="new" />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/my-list"
        element={
          <ProtectedRoute>
            <Dashboard activeSection="mylist" />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App