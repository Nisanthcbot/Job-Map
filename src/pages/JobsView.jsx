import React, { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import Sidebar from '../components/Sidebar';
import JobCard from '../components/JobCard';
import { fetchJobs } from '../utils/fetchJobs';
import { Search, MapPin, Briefcase, ChevronLeft, ChevronRight, AlertCircle, Loader2 } from 'lucide-react';
import './JobsView.css';

const CITIES = [
  'All Cities', 'Bangalore', 'Chennai', 'Mumbai', 'Hyderabad', 
  'Pune', 'Delhi', 'Coimbatore', 'Kochi', 'Kolkata', 'Ahmedabad'
];

const JOB_TYPES = [
  'All Types', 'Full Time', 'Part Time', 'Remote', 'Internship', 'Contract'
];

const JobsView = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('software developer');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedType, setSelectedType] = useState('All Types');
  const [page, setPage] = useState(1);

  const handleFetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const query = `${searchTerm} jobs in ${selectedCity === 'All Cities' ? 'India' : selectedCity}`;
      
      const employmentTypes = selectedType === 'All Types' ? null : 
        selectedType.toUpperCase().replace(' ', ''); // mapping Full Time -> FULLTIME

      const data = await fetchJobs({
        query,
        page,
        employment_types: employmentTypes,
        remote_jobs_only: selectedType === 'Remote'
      });

      setJobs(data || []);
    } catch (err) {
      console.error('JobsView Debug:', err);
      setError(err.message || 'Failed to fetch jobs. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleFetch();
  }, [page, selectedCity, selectedType]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    handleFetch();
  };

  return (
    <div className="jobs-view-page flex flex-col h-screen overflow-hidden">
      <Navigation />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar aria-label="Sidebar" />
        
        <main className="jobs-view-container flex-1 overflow-y-auto p-6 bg-[#f3f4f6]">
          <div className="max-w-6xl mx-auto">
            {/* Header section with search */}
            <div className="jobs-view-header glass-card p-6 mb-8">
              <h1 className="text-3xl font-bold mb-2 text-slate-800">Discover Opportunities</h1>
              <p className="text-slate-500 mb-6">Real-time developer jobs across India, fresh from the source.</p>

              <form onSubmit={handleSearchSubmit} className="search-bar-container">
                <div className="search-input-wrap">
                  <Search size={20} className="search-icon" />
                  <input 
                    type="text" 
                    placeholder="Search by title, role or skill..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                  <button type="submit" className="search-submit-btn">Search Jobs &gt;</button>
                </div>
              </form>

              <div className="filters-container mt-6">
                <div className="filter-group">
                  <div className="filter-label"><MapPin size={14} /> City</div>
                  <div className="filter-pills">
                    {CITIES.map(city => (
                      <button 
                        key={city}
                        className={`filter-pill ${selectedCity === city ? 'active' : ''}`}
                        onClick={() => setSelectedCity(city)}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="filter-group mt-4">
                  <div className="filter-label"><Briefcase size={14} /> Job Type</div>
                  <div className="filter-pills">
                    {JOB_TYPES.map(type => (
                      <button 
                        key={type}
                        className={`filter-pill ${selectedType === type ? 'active' : ''}`}
                        onClick={() => setSelectedType(type)}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="jobs-results-content min-h-[400px]">
              {loading ? (
                <div className="flex flex-col items-center justify-center p-20">
                  <Loader2 size={48} className="text-primary animate-spin mb-4" />
                  <p className="text-slate-500 font-medium">Scanning live sources...</p>
                </div>
              ) : error ? (
                <div className="error-card glass-card p-10 flex flex-col items-center text-center">
                  <AlertCircle size={48} className="text-red-500 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Something went wrong</h3>
                  <p className="text-slate-500 mb-6">{error}</p>
                  <button onClick={handleFetch} className="retry-btn">Try Again</button>
                </div>
              ) : jobs.length === 0 ? (
                <div className="empty-card glass-card p-20 flex flex-col items-center text-center">
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="text-2xl font-bold mb-2">No jobs matched your search</h3>
                  <p className="text-slate-500">Try adjusting your filters or search keywords.</p>
                </div>
              ) : (
                <>
                  <div className="jobs-grid">
                    {jobs.map((job, idx) => (
                      <JobCard key={job.job_id || idx} job={job} />
                    ))}
                  </div>

                  {/* Pagination */}
                  <div className="pagination-controls flex items-center justify-center gap-6 mt-12 mb-8">
                    <button 
                      className={`page-btn ${page === 1 ? 'disabled' : ''}`}
                      onClick={() => page > 1 && setPage(page - 1)}
                      disabled={page === 1}
                    >
                      <ChevronLeft size={20} /> Previous
                    </button>
                    <span className="page-indicator">Page {page}</span>
                    <button 
                      className="page-btn"
                      onClick={() => setPage(page + 1)}
                    >
                      Next <ChevronRight size={20} />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default JobsView;
