import React, { useContext } from 'react';
import Navigation from '../components/Navigation';
import { Link } from 'react-router-dom';
import { userData } from '../data/mockData';
import {
  Edit2, Bookmark, Send, Settings, ArrowRight,
  LayoutGrid, List, Briefcase, Eye, FileUp,
  Banknote, Box, Calendar, FileText, MapPin
} from 'lucide-react';
import { Button } from '../components/ui';
import { SavedJobsContext } from '../context/SavedJobsContext';
import { useProfile } from '../context/ProfileContext';
import Sidebar from '../components/Sidebar';
import './SavedView.css';

const SavedView = () => {
  const { savedJobs, removeJob } = useContext(SavedJobsContext);
  const { userProfile } = useProfile();
  
  return (
    <div className="saved-page w-full">
      <Navigation />

      <div className="saved-body flex">
        <Sidebar />

        {/* ── MAIN CONTENT ── */}
        <main className="saved-main">
          <div className="saved-content">

            {/* Active Journey */}
            <section>
              <div className="section-header">
                <h2 className="section-title">Active Journey</h2>
                <a href="#" className="section-link">View History <ArrowRight size={15} /></a>
              </div>

              <div className="journey-grid">
                {/* Interviewing */}
                <div className="journey-card journey-card--gold">
                  <div className="journey-card-top">
                    <div className="journey-icon journey-icon--gold">
                      <Briefcase size={19} />
                    </div>
                    <span className="journey-status journey-status--gold">INTERVIEWING</span>
                  </div>
                  <h3 className="journey-job-title">Design Lead</h3>
                  <p className="journey-company">Atlas Media Group</p>
                  <div className="journey-info-row">
                    <Calendar size={14} />
                    Final Interview: Oct 24, 2:00 PM
                  </div>
                </div>

                {/* Applied */}
                <div className="journey-card journey-card--blue">
                  <div className="journey-card-top">
                    <div className="journey-icon journey-icon--blue">
                      <FileText size={19} />
                    </div>
                    <span className="journey-status journey-status--blue">APPLIED</span>
                  </div>
                  <h3 className="journey-job-title">Senior Product Designer</h3>
                  <p className="journey-company">Nebula Systems</p>
                  <p className="journey-meta">Applied 3 days ago • Reviewing</p>
                </div>

                {/* Viewed */}
                <div className="journey-card journey-card--grey">
                  <div className="journey-card-top">
                    <div className="journey-icon journey-icon--grey">
                      <Eye size={19} />
                    </div>
                    <span className="journey-status journey-status--grey">VIEWED</span>
                  </div>
                  <h3 className="journey-job-title">UX Architect</h3>
                  <p className="journey-company">CloudFlow</p>
                  <p className="journey-meta">Last viewed by recruiter 2h ago</p>
                </div>
              </div>
            </section>

            {/* Saved Opportunities */}
            <section>
              <div className="section-header">
                <h2 className="section-title">Saved Opportunities</h2>
                <div className="view-toggle">
                  <button className="view-btn view-btn--active"><LayoutGrid size={18} /></button>
                  <button className="view-btn"><List size={18} /></button>
                </div>
              </div>

              <div className="jobs-list">
                {savedJobs.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-12 text-center text-text-muted border border-dashed border-border rounded-xl">
                    <Bookmark size={40} className="mb-4 text-slate-300" />
                    <h3 className="text-lg font-bold text-text mb-2">No saved jobs yet</h3>
                    <p className="text-sm">Jobs you save will appear here for easy access later.</p>
                    <Link to="/list" className="mt-6 text-sm font-bold text-primary hover:underline">
                      Explore jobs
                    </Link>
                  </div>
                ) : (
                  savedJobs.map((job) => (
                    <div className="job-card" key={job.id}>
                      <div className="job-logo job-logo--blue">
                        <Banknote size={22} />
                        <span>CMPNY</span>
                      </div>
                      <div className="job-info">
                        <Link to={`/job/${job.id}`} className="hover:text-primary transition-colors">
                          <h3 className="job-title">{job.title}</h3>
                        </Link>
                        <p className="job-meta">
                          {job.company}
                          <span className="job-dot">•</span>
                          <MapPin size={12} className="job-location-icon" />
                          {job.location}
                        </p>
                        <div className="job-tags">
                          {job.badges?.map((badge, i) => (
                            <span className={`job-tag ${badge === 'New' ? 'job-tag--new' : ''}`} key={i}>{badge}</span>
                          ))}
                        </div>
                      </div>
                      <div className="job-actions">
                        <button onClick={() => removeJob(job.id)} className="text-primary hover:text-orange-500 transition-colors bg-transparent border-none p-0 cursor-pointer">
                          <Bookmark size={19} className="job-bookmark fill-current" />
                        </button>
                        <div className="job-right">
                          <span className="job-salary">{job.salary}</span>
                          <Button variant="primary" className="job-apply-btn">Apply Now</Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Resume + Preferences */}
            <div className="bottom-grid">
              {/* My Resume */}
              <section className="bottom-card">
                <h2 className="section-title">My Resume</h2>
                <div className="resume-card">
                  <div className="resume-drop">
                    <FileUp size={30} className="resume-icon" />
                    <h4 className="resume-filename">Elena_Rodriguez_CV_2024.pdf</h4>
                    <p className="resume-date">Uploaded Oct 12, 2024</p>
                    <div className="resume-actions">
                      <button className="resume-btn resume-btn--outline">Replace</button>
                      <button className="resume-btn resume-btn--solid">View</button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Preferences */}
              <section className="bottom-card">
                <h2 className="section-title">Preferences</h2>
                <div className="prefs-card">
                  <div className="pref-row">
                    <div>
                      <h4 className="pref-title">Job Alerts</h4>
                      <p className="pref-sub">Daily email summary</p>
                    </div>
                    <div className="toggle toggle--on">
                      <div className="toggle-knob toggle-knob--right" />
                    </div>
                  </div>
                  <div className="pref-row">
                    <div>
                      <h4 className="pref-title">Profile Visibility</h4>
                      <p className="pref-sub">Visible to recruiters</p>
                    </div>
                    <div className="toggle toggle--on">
                      <div className="toggle-knob toggle-knob--right" />
                    </div>
                  </div>
                  <div className="pref-row">
                    <div>
                      <h4 className="pref-title pref-title--muted">AI Matching</h4>
                      <p className="pref-sub">Personalized feed</p>
                    </div>
                    <div className="toggle toggle--off">
                      <div className="toggle-knob toggle-knob--left" />
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Footer */}
            <footer className="saved-footer">
              <span>© 2024 JobMap Discovery Platform</span>
              <div className="footer-links">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Job Board Links</a>
                <a href="#">Careers</a>
              </div>
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
};

export default SavedView;
