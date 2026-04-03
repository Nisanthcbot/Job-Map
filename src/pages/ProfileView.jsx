import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import {
  Map, Bookmark, FileText, MessageSquare,
  Plus, X, Link2, MapPin,
  Pencil, Camera, ExternalLink
} from 'lucide-react';
import './ProfileView.css';

/* ─── mock profile data ─── */
const profile = {
  name: 'Alex Carter',
  title: 'Senior Spatial Analyst',
  location: 'San Francisco, CA',
  portfolio: 'Portfolio',
  linkedin: 'LinkedIn',
  avatar: 'https://ui-avatars.com/api/?name=Alex+Carter&background=2c3e50&color=fff&size=256&bold=true',
  summary:
    'Highly analytical and detail-oriented Spatial Analyst with over 8 years of experience in geographic data science and urban planning. Passionate about leveraging spatial intelligence to solve complex infrastructure challenges and optimize urban mobility networks. Proven track record of delivering high-impact visualizations for Fortune 500 tech firms and municipal governments.',
  experience: [
    {
      id: 1,
      role: 'Senior Spatial Analyst',
      company: 'GeoCore Systems',
      period: 'JAN 2020 — PRESENT',
      bullets: [
        'Architected global spatial databases for autonomous vehicle routing algorithms.',
        'Led a team of 5 junior analysts in developing real-time traffic flow visualizations.',
        'Reduced data processing latency by 40% through custom Python automation scripts.',
      ],
      current: true,
    },
    {
      id: 2,
      role: 'GIS Specialist',
      company: 'Urban Design Labs',
      period: 'JUN 2016 — DEC 2019',
      bullets: [
        'Managed environmental impact mapping for over 30 city-scale development projects across the Pacific Northwest.',
      ],
      current: false,
    },
  ],
  technicalSkills: ['ArcGIS Pro', 'Python (Pandas)', 'SQL', 'QGIS'],
  softSkills: ['Strategic Planning', 'Team Leadership'],
  education: [
    {
      id: 1,
      degree: 'M.S. in Geographic Information Systems',
      school: 'Stanford University',
      year: 'Class of 2016',
    },
    {
      id: 2,
      degree: 'B.S. in Urban Planning',
      school: 'University of Washington',
      year: 'Class of 2014',
    },
  ],
  projects: [
    {
      id: 1,
      title: 'Urban Heat Island Mitigation Mapping',
      link: 'github.com/acarter/urban-heat-mapping',
      description:
        'Developed an interactive spatial tool to identify high-risk heat zones in San Francisco, integrating satellite thermal imaging with public housing data to prioritize green infrastructure projects.',
    },
  ],
};

const ProfileView = () => {
  const [linkedinUrl, setLinkedinUrl] = useState('');

  return (
    <div className="pv-page">
      <Navigation />

      <div className="pv-body">
        {/* ── Inner Left Sidebar ── */}
        <aside className="pv-sidebar">
          {/* User mini-card */}
          <div className="pv-user-card">
            <div className="pv-user-avatar">
              <img src={profile.avatar} alt={profile.name} />
            </div>
            <div className="pv-user-info">
              <span className="pv-user-name">{profile.name}</span>
              <span className="pv-user-title">{profile.title}</span>
            </div>
          </div>

          {/* Inner nav menu */}
          <nav className="pv-menu">
            <button className="pv-menu-item">
              <Map size={17} className="pv-menu-icon" />
              Map Discovery
            </button>
            <button className="pv-menu-item pv-menu-item--active">
              <Bookmark size={17} className="pv-menu-icon" />
              Saved Roles
            </button>
            <button className="pv-menu-item">
              <FileText size={17} className="pv-menu-icon" />
              Applications
            </button>
            <button className="pv-menu-item">
              <MessageSquare size={17} className="pv-menu-icon" />
              Messages
            </button>
          </nav>

          <button className="pv-post-btn">Post a Listing</button>
        </aside>

        {/* ── Main Content ── */}
        <main className="pv-main">

          {/* LinkedIn Sync Banner */}
          <div className="pv-linkedin-banner">
            <div className="pv-linkedin-left">
              <div className="pv-linkedin-logo">in</div>
              <div>
                <p className="pv-linkedin-title">Sync with LinkedIn</p>
                <p className="pv-linkedin-sub">Instantly populate your profile with your professional data.</p>
              </div>
            </div>
            <div className="pv-linkedin-right">
              <input
                className="pv-linkedin-input"
                placeholder="linkedin.com/in/username"
                value={linkedinUrl}
                onChange={e => setLinkedinUrl(e.target.value)}
              />
              <button className="pv-linkedin-btn">Import</button>
            </div>
          </div>

          {/* Profile Hero */}
          <div className="pv-hero-card">
            <div className="pv-hero-photo-wrap">
              <img src={profile.avatar} alt={profile.name} className="pv-hero-photo" />
              <button className="pv-hero-cam"><Camera size={13} /></button>
            </div>
            <div className="pv-hero-info">
              <h1 className="pv-hero-name">{profile.name}</h1>
              <p className="pv-hero-title">{profile.title}</p>
              <div className="pv-hero-meta">
                <span className="pv-hero-meta-item"><MapPin size={13} /> {profile.location}</span>
                <span className="pv-hero-meta-item pv-hero-link"><Link2 size={13} /> {profile.portfolio}</span>
                <span className="pv-hero-meta-item pv-hero-link"><span className="pv-in-badge">in</span> {profile.linkedin}</span>
              </div>
            </div>
            <button className="pv-hero-edit"><Pencil size={14} /></button>
          </div>

          {/* Professional Summary */}
          <section className="pv-section">
            <div className="pv-section-header">
              <div className="pv-section-accent" />
              <h2 className="pv-section-title">Professional Summary</h2>
            </div>
            <div className="pv-card">
              <p className="pv-summary-text">{profile.summary}</p>
            </div>
          </section>

          {/* Experience + Education (left) | Skills (right) */}
          <div className="pv-two-col">
            {/* Left column: Experience + Education stacked */}
            <div className="pv-exp-col">
              {/* Experience */}
              <section className="pv-section">
                <div className="pv-section-header">
                  <div className="pv-section-accent" />
                  <h2 className="pv-section-title">Experience</h2>
                  <button className="pv-add-btn"><Plus size={14} /> Add Position</button>
                </div>

                <div className="pv-exp-list">
                  {profile.experience.map(exp => (
                    <div className="pv-card pv-exp-card" key={exp.id}>
                      <div className="pv-exp-top">
                        <div className="pv-exp-icon">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="2" y="7" width="20" height="14" rx="2" />
                            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                          </svg>
                        </div>
                        <div className="pv-exp-meta">
                          <span className="pv-exp-role">{exp.role}</span>
                          <span className="pv-exp-company">{exp.company}</span>
                        </div>
                        <span className={`pv-exp-period ${exp.current ? 'pv-exp-period--current' : ''}`}>{exp.period}</span>
                      </div>
                      <ul className="pv-exp-bullets">
                        {exp.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education — directly below Experience */}
              <section className="pv-section" style={{ marginTop: 24 }}>
                <div className="pv-section-header">
                  <div className="pv-section-accent" />
                  <h2 className="pv-section-title">Education</h2>
                  <button className="pv-add-btn"><Plus size={14} /> Add Education</button>
                </div>
                <div className="pv-exp-list">
                  {profile.education.map(edu => (
                    <div className="pv-card pv-exp-card" key={edu.id}>
                      <div className="pv-exp-top">
                        <div className="pv-exp-icon">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                            <path d="M6 12v5c3 3 9 3 12 0v-5" />
                          </svg>
                        </div>
                        <div className="pv-exp-meta">
                          <span className="pv-exp-role">{edu.degree}</span>
                          <span className="pv-exp-company">{edu.school}</span>
                        </div>
                        <span className="pv-exp-period">{edu.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right column: Skills only */}
            <div className="pv-right-col">
              <section className="pv-section">
                <div className="pv-section-header">
                  <h2 className="pv-section-title">Skills</h2>
                  <button className="pv-add-btn"><Plus size={14} /> Add Skill</button>
                </div>
                <div className="pv-card">
                  <p className="pv-skill-group-label">TECHNICAL</p>
                  <div className="pv-skill-tags">
                    {profile.technicalSkills.map(s => (
                      <span key={s} className="pv-skill-tag">
                        {s} <button className="pv-skill-remove"><X size={11} /></button>
                      </span>
                    ))}
                  </div>
                  <p className="pv-skill-group-label" style={{ marginTop: 18 }}>SOFT SKILLS</p>
                  <div className="pv-skill-tags">
                    {profile.softSkills.map(s => (
                      <span key={s} className="pv-skill-tag">
                        {s} <button className="pv-skill-remove"><X size={11} /></button>
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Projects */}
          <section className="pv-section">
            <div className="pv-section-header">
              <div className="pv-section-accent" />
              <h2 className="pv-section-title">Projects</h2>
              <button className="pv-add-btn"><Plus size={14} /> Add Project</button>
            </div>
            {profile.projects.map(proj => (
              <div className="pv-card pv-project-card" key={proj.id}>
                <h3 className="pv-project-title">{proj.title}</h3>
                <a href={`https://${proj.link}`} className="pv-project-link">
                  <ExternalLink size={12} /> {proj.link}
                </a>
                <p className="pv-project-desc">{proj.description}</p>
              </div>
            ))}
          </section>

        </main>
      </div>
    </div>
  );
};

export default ProfileView;
