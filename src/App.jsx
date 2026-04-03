import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MapView from './pages/MapView';
import JobListView from './pages/JobListView';
import SavedView from './pages/SavedView';
import JobDetails from './pages/JobDetails';
import ProfileView from './pages/ProfileView';
import JobsView from './pages/JobsView';
import { SavedJobsProvider } from './context/SavedJobsContext';
import { ProfileProvider } from './context/ProfileContext';
import { JobsProvider } from './context/JobsContext';
import './index.css';
import 'leaflet/dist/leaflet.css';

function App() {
  return (
    <ProfileProvider>
      <JobsProvider>
        <SavedJobsProvider>
          <Router>
            <div className="flex h-screen w-screen overflow-hidden">
              <Routes>
                <Route path="/" element={<MapView />} />
                <Route path="/list" element={<JobListView />} />
                <Route path="/saved" element={<SavedView />} />
                <Route path="/profile" element={<ProfileView />} />
                <Route path="/job/:id" element={<JobDetails />} />
                <Route path="/jobs" element={<JobsView />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </Router>
        </SavedJobsProvider>
      </JobsProvider>
    </ProfileProvider>
  );
}


export default App;
