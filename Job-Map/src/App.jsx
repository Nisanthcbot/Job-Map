import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MapView from './pages/MapView';
import JobListView from './pages/JobListView'; // Legacy static list
import JobsView from './pages/JobsView';       // New JSearch API view
import SavedView from './pages/SavedView';
import JobDetails from './pages/JobDetails';
import ProfileView from './pages/ProfileView';
import { ProfileProvider } from './context/ProfileContext';
import { SavedJobsProvider } from './context/SavedJobsContext';
import './index.css';
import 'leaflet/dist/leaflet.css';

function App() {
  return (
    <ProfileProvider>
      <SavedJobsProvider>
        <Router>
          <div className="flex h-screen w-screen overflow-hidden">
            <Routes>
              <Route path="/" element={<MapView />} />
              <Route path="/list" element={<JobListView />} />
              <Route path="/jobs" element={<JobsView />} />
              <Route path="/saved" element={<SavedView />} />
              <Route path="/profile" element={<ProfileView />} />
              <Route path="/job/:id" element={<JobDetails />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </SavedJobsProvider>
    </ProfileProvider>
  );
}

export default App;
