import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import SignupPage from './pages/SignupPage'
import RoleSelectionPage from './pages/RoleSelectionPage'
import ClubDiscoveryPage from './pages/ClubDiscoveryPage'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import FinancialsPage from './pages/FinancialsPage'
import MembershipsPage from './pages/MembershipsPage'
import CalendarPage from './pages/CalendarPage'
import ResourceHubPage from './pages/ResourceHubPage'
import ClubDetailsPage from './pages/ClubDetailsPage'
import EventDetailsPage from './pages/EventDetailsPage'
import ClubApplicationPage from './pages/ClubApplicationPage'
import CreateEventPage from './pages/CreateEventPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/role-selection" element={<RoleSelectionPage />} />
        <Route path="/discovery" element={<ClubDiscoveryPage />} />
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/financials" element={<FinancialsPage />} />
        <Route path="/memberships" element={<MembershipsPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/resource-hub" element={<ResourceHubPage />} />
        <Route path="/club/:id" element={<ClubDetailsPage />} />
        <Route path="/event/:id" element={<EventDetailsPage />} />
        <Route path="/apply/:id" element={<ClubApplicationPage />} />
        <Route path="/admin/create-event" element={<CreateEventPage />} />
        {/* Fallback to Landing for unknown routes */}
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </Router>
  )
}

export default App
