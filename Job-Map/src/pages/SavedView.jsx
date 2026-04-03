import React from 'react';
import Navigation from '../components/Navigation';
import { Link } from 'react-router-dom';
import { userData } from '../data/mockData';
import {
  Edit2, Bookmark, Send, Settings, ArrowRight,
  LayoutGrid, List, Briefcase, Eye, FileUp,
  Banknote, Box, Calendar, FileText, MapPin
} from 'lucide-react';
import { Button } from '../components/ui';
import './SavedView.css';

const SavedView = () => {
  return (
    <div className="saved-page">
      <Navigation />

      <div className="saved-body">
        {/* ── LEFT SIDEBAR ── */}
        <aside className="saved-sidebar">

          {/* Profile Card */}
          <div className="saved-card">
            <div className="profile-header">
              <Link to="/profile" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="avatar-wrap" style={{ cursor: 'pointer' }}>
                  <div className="avatar-ring">
                    <img
                      src="https://ui-avatars.com/api/?name=Elena+Rodriguez&background=1e293b&color=fff&size=128"
                      alt="Elena Rodriguez"
                    />
                  </div>
                  <button className="avatar-edit-btn" onClick={e => e.preventDefault()}><Edit2 size={13} /></button>
                </div>
                <h2 className="profile-name">{userData.name}</h2>
                <p className="profile-title">{userData.title}</p>
              </Link>
              <div className="profile-tags">
                <span className="profile-tag">Remote Only</span>
                <span className="profile-tag">$140k+</span>
              </div>
            </div>

            {/* Nav Menu */}
            <nav className="saved-menu">
              <button className="saved-menu-item saved-menu-item--active">
                <span className="saved-menu-label">
                  <Bookmark size={17} className="saved-menu-icon fill-primary" />
                  Saved Jobs
                </span>
                <span className="saved-menu-badge saved-menu-badge--primary">{userData.savedJobsCount}</span>
              </button>
              <button className="saved-menu-item">
                <span className="saved-menu-label">
                  <Send size={17} className="saved-menu-icon" />
                  Applications
                </span>
                <span className="saved-menu-badge">{userData.applicationsCount}</span>
              </button>
              <button className="saved-menu-item">
                <span className="saved-menu-label">
                  <Settings size={17} className="saved-menu-icon" />
                  Settings
                </span>
              </button>
            </nav>
          </div>

          {/* Profile Strength Card */}
          <div className="saved-card strength-card">
            <h3 className="strength-title">Profile Strength</h3>
            <div className="strength-bar-track">
              <div className="strength-bar-fill" style={{ width: `${userData.profileCompletion}%` }} />
            </div>
            <p className="strength-hint">Add your portfolio to reach 100% and unlock premium insights.</p>
            <button className="strength-btn">Complete Profile</button>

            {/* Decorative chart */}
            <div className="strength-deco">
              <svg width="88" height="88" viewBox="0 0 24 24" fill="currentColor">
                <rect x="18" y="10" width="4" height="14" rx="1" />
                <rect x="11" y="4" width="4" height="20" rx="1" />
                <rect x="4" y="14" width="4" height="10" rx="1" />
              </svg>
            </div>
          </div>
        </aside>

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
                {/* Job 1 */}
                <div className="job-card">
                  <div className="job-logo job-logo--blue">
                    <Banknote size={22} />
                    <span>COMPANY</span>
                  </div>
                  <div className="job-info">
                    <h3 className="job-title">Lead Interface Strategist</h3>
                    <p className="job-meta">
                      Vantage UX
                      <span className="job-dot">•</span>
                      <MapPin size={12} className="job-location-icon" />
                      San Francisco, CA (Hybrid)
                    </p>
                    <div className="job-tags">
                      <span className="job-tag">Figma Expert</span>
                      <span className="job-tag">5+ Years Exp</span>
                      <span className="job-tag job-tag--new">New</span>
                    </div>
                  </div>
                  <div className="job-actions">
                    <Bookmark size={19} className="job-bookmark fill-primary" />
                    <div className="job-right">
                      <span className="job-salary">$160k – $210k</span>
                      <Button variant="primary" className="job-apply-btn">Apply Now</Button>
                    </div>
                  </div>
                </div>

                {/* Job 2 */}
                <div className="job-card">
                  <div className="job-logo job-logo--dark">
                    <Box size={22} className="job-logo-icon-blue" />
                    <span>COMPANY</span>
                  </div>
                  <div className="job-info">
                    <h3 className="job-title">Visual Systems Designer</h3>
                    <p className="job-meta">
                      FlowState Mobile
                      <span className="job-dot">•</span>
                      <MapPin size={12} className="job-location-icon" />
                      Austin, TX (Remote)
                    </p>
                    <div className="job-tags">
                      <span className="job-tag">Design Systems</span>
                      <span className="job-tag">SwiftUI Basics</span>
                    </div>
                  </div>
                  <div className="job-actions">
                    <Bookmark size={19} className="job-bookmark fill-primary" />
                    <div className="job-right">
                      <span className="job-salary">$135k – $155k</span>
                      <Button variant="outline" className="job-apply-btn-outline">Apply Now</Button>
                    </div>
                  </div>
                </div>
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
