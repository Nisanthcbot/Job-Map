import React, { createContext, useState, useEffect } from 'react';
import { userData } from '../data/mockData';
import './SavedJobsContext.css';
import { CheckCircle2, X, Info } from 'lucide-react';

export const SavedJobsContext = createContext({
  savedJobs: [],
  saveJob: () => {},
  removeJob: () => {},
  isJobSaved: () => false,
});

export const SavedJobsProvider = ({ children }) => {
  // Use user's name as a unique identifier for storage
  const storageKey = `savedJobs_${userData.name.replace(/\s+/g, '_')}`;

  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const item = window.localStorage.getItem(storageKey);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error('Error reading localStorage', error);
      return [];
    }
  });

  const [toastOptions, setToastOptions] = useState({ show: false, message: '', type: 'success' });

  // Sync to local storage whenever savedJobs changes
  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(savedJobs));
  }, [savedJobs, storageKey]);

  const showToastMsg = (message, type = 'success') => {
    setToastOptions({ show: true, message, type });
    setTimeout(() => {
      setToastOptions({ show: false, message: '', type: 'success' });
    }, 3000);
  };

  const saveJob = (job) => {
    setSavedJobs((prev) => {
      // Prevent duplicates
      if (prev.find((j) => j.id === job.id)) return prev;
      return [...prev, job];
    });
    showToastMsg('Job saved successfully!');
  };

  const removeJob = (jobId) => {
    setSavedJobs((prev) => prev.filter((j) => j.id !== jobId));
    showToastMsg('Job removed from saved list.', 'error');
  };

  const isJobSaved = (jobId) => {
    return savedJobs.some((j) => j.id === jobId);
  };

  return (
    <SavedJobsContext.Provider value={{ savedJobs, saveJob, removeJob, isJobSaved }}>
      {children}
      
      <div className={`global-toast ${toastOptions.show ? 'show' : ''}`}>
        <div className="toast-content">
          {toastOptions.type === 'error' ? (
            <Info size={18} className="toast-icon text-red-500" style={{ color: '#ef4444' }} />
          ) : (
            <CheckCircle2 size={18} className="toast-icon text-primary" style={{ color: '#10b981' }} />
          )}
          <span className="toast-text">{toastOptions.message}</span>
        </div>
        <button className="toast-close" onClick={() => setToastOptions({ show: false, message: '' })}>
          <X size={16} />
        </button>
      </div>
    </SavedJobsContext.Provider>
  );
};
