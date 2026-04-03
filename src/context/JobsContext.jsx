import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchJobs } from '../utils/fetchJobs';

const JobsContext = createContext({
  jobs: [],
  loading: false,
  error: null,
  filters: {
    searchTerm: 'software developer',
    selectedCity: 'All Cities',
    selectedType: 'All Types',
    page: 1
  },
  setFilters: () => {},
  refreshJobs: () => {}
});

export const useJobs = () => useContext(JobsContext);

export const JobsProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    searchTerm: 'software developer',
    selectedCity: 'All Cities',
    selectedType: 'All Types',
    page: 1
  });

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { searchTerm, selectedCity, selectedType, page } = filters;
      const query = `${searchTerm} jobs in ${selectedCity === 'All Cities' ? 'India' : selectedCity}`;
      
      const employmentTypes = selectedType === 'All Types' ? null : 
        selectedType.toUpperCase().replace(' ', '');

      const data = await fetchJobs({
        query,
        page,
        employment_types: employmentTypes,
        remote_jobs_only: selectedType === 'Remote'
      });

      setJobs(data || []);
    } catch (err) {
      console.error('JobsContext Error:', err);
      setError(err.message || 'Failed to fetch jobs.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Handle automatic refreshing when filters change
  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  return (
    <JobsContext.Provider value={{ 
      jobs, 
      loading, 
      error, 
      filters, 
      setFilters: updateFilters,
      refreshJobs: loadJobs 
    }}>
      {children}
    </JobsContext.Provider>
  );
};
