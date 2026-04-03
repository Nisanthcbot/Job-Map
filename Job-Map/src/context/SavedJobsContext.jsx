import React, { createContext, useState, useEffect } from 'react';

export const SavedJobsContext = createContext({
  savedJobs: [],
  saveJob: () => {},
  removeJob: () => {},
  isJobSaved: () => false,
});

export const SavedJobsProvider = ({ children }) => {
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const item = window.localStorage.getItem('savedJobs');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error('Error reading localStorage', error);
      return [];
    }
  });

  // Sync to local storage whenever savedJobs changes
  useEffect(() => {
    window.localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
  }, [savedJobs]);

  const saveJob = (job) => {
    setSavedJobs((prev) => {
      // Prevent duplicates
      if (prev.find((j) => (j.id || j.job_id) === (job.id || job.job_id))) return prev;
      return [...prev, job];
    });
  };

  const removeJob = (jobId) => {
    setSavedJobs((prev) => prev.filter((j) => (j.id || j.job_id) !== jobId));
  };

  const isJobSaved = (jobId) => {
    return savedJobs.some((j) => (j.id || j.job_id) === jobId);
  };

  return (
    <SavedJobsContext.Provider value={{ savedJobs, saveJob, removeJob, isJobSaved }}>
      {children}
    </SavedJobsContext.Provider>
  );
};
