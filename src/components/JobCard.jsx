import React from 'react';
import { MapPin, Briefcase, Calendar, ExternalLink, Building2 } from 'lucide-react';

const JobCard = ({ job }) => {
  const {
    job_title,
    employer_name,
    employer_logo,
    job_city,
    job_state,
    job_employment_type,
    job_posted_at_datetime_utc,
    job_description,
    job_apply_link
  } = job;

  // Formatting date
  const postDate = job_posted_at_datetime_utc 
    ? new Date(job_posted_at_datetime_utc).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    : 'Recently';

  // Short description limit 150 chars
  const shortDesc = job_description 
    ? (job_description.length > 150 ? job_description.substring(0, 150) + '...' : job_description)
    : 'No description provided.';

  const location = [job_city, job_state].filter(Boolean).join(', ') || 'India';

  return (
    <div className="job-api-card animate-fade-in">
      <div className="job-api-card-header">
        <div className="job-api-logo-container">
          {employer_logo ? (
            <img src={employer_logo} alt={employer_name} className="job-api-logo" onError={(e) => { e.target.src = ''; e.target.parentElement.innerHTML = '<div class="job-api-logo-fallback"><Building2 size={24} /></div>'; }} />
          ) : (
            <div className="job-api-logo-fallback">
              <Building2 size={24} />
            </div>
          )}
        </div>
        <div className="job-api-header-info">
          <h3 className="job-api-title">{job_title}</h3>
          <p className="job-api-employer">{employer_name}</p>
        </div>
      </div>

      <div className="job-api-meta">
        <div className="job-api-meta-item">
          <MapPin size={14} />
          <span>{location}</span>
        </div>
        <div className="job-api-meta-item">
          <Briefcase size={14} />
          <span className="job-api-type-badge">{job_employment_type || 'Full Time'}</span>
        </div>
        <div className="job-api-meta-item">
          <Calendar size={14} />
          <span>{postDate}</span>
        </div>
      </div>

      <p className="job-api-description">{shortDesc}</p>

      <div className="job-api-footer">
        <button className="job-api-btn-secondary" onClick={() => window.open(job_apply_link, '_blank')}>
          View Details
        </button>
        <a href={job_apply_link} target="_blank" rel="noopener noreferrer" className="job-api-btn-primary">
          Apply Now <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
};

export default JobCard;
