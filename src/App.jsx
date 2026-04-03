import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MapView from './pages/MapView';
import JobListView from './pages/JobListView';
import SavedView from './pages/SavedView';
import JobDetails from './pages/JobDetails';
import ProfileView from './pages/ProfileView';
import './index.css';
import 'leaflet/dist/leaflet.css';

function App() {
  return (
    <Router>
      <div className="flex h-screen w-screen overflow-hidden">
        {/* We use a conditional layout where MapView has its own special layout, 
            but other views share a general Layout with Sidebar & TopNavigation */}
        <Routes>
          <Route path="/" element={<MapView />} />
          <Route path="/list" element={<JobListView />} />
          <Route path="/saved" element={<SavedView />} />
          <Route path="/profile" element={<ProfileView />} />
          <Route path="/job/:id" element={<JobDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
