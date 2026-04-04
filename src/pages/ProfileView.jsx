import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import {
  Map, Bookmark, FileText, MessageSquare,
  Plus, X, Link2, MapPin,
  Pencil, Trash2, ExternalLink
} from 'lucide-react';
import './ProfileView.css';
import { PositionModal, ProjectModal, SkillModal, EducationModal, ProfileInfoModal, DeleteConfirmModal } from '../components/ProfileModals';
import { LinkedInImportModal } from '../components/LinkedInImport';
import { ResumeImportModal } from '../components/ResumeImport';
import { Toaster } from 'react-hot-toast';
import { useProfile } from '../context/ProfileContext';
import Sidebar from '../components/Sidebar';


const ProfileView = () => {
  const { userProfile, setUserProfile, defaultProfile } = useProfile();
  const profile = userProfile;

  if (!profile) return null; // Defensive check for context loading

  const [modals, setModals] = useState({ position: false, project: false, skill: false, education: false, profileInfo: false, linkedinImport: false, resumeImport: false });
  const [editingData, setEditingData] = useState({ position: null, project: null, education: null });
  const [pendingDelete, setPendingDelete] = useState({ isOpen: false, type: null, id: null, isTech: null });

  const openModal = (type, data = null) => {
    setEditingData(prev => ({...prev, [type]: data}));
    setModals(prev => ({...prev, [type]: true}));
  };
  const closeModal = (type) => {
    setModals(prev => ({...prev, [type]: false}));
    setEditingData(prev => ({...prev, [type]: null}));
  };

  const handleSaveProfileInfo = (data) => setUserProfile(p => ({ ...p, ...data }));

  const handleSavePosition = (pos) => setUserProfile(p => {
    const exists = p.experience.find(e => e.id === pos.id);
    return { ...p, experience: exists ? p.experience.map(e => e.id === pos.id ? pos : e) : [pos, ...p.experience] };
  });

  const handleSaveProject = (proj) => setUserProfile(p => {
    const exists = p.projects.find(e => e.id === proj.id);
    return { ...p, projects: exists ? p.projects.map(e => e.id === proj.id ? proj : e) : [proj, ...p.projects] };
  });

  const handleSaveEducation = (edu) => setUserProfile(p => {
    const exists = p.education.find(e => e.id === edu.id);
    return { ...p, education: exists ? p.education.map(e => e.id === edu.id ? edu : e) : [edu, ...p.education] };
  });

  const handleAddSkill = (skill) => {
    setUserProfile(p => {
      const isTech = skill.category === 'Technical';
      return {
        ...p,
        technicalSkills: isTech ? [...p.technicalSkills, skill.name] : p.technicalSkills,
        softSkills: !isTech ? [...p.softSkills, skill.name] : p.softSkills
      };
    });
  };

  const handleDeletePosition = (id) => setPendingDelete({ isOpen: true, type: 'position', id });
  const handleDeleteEducation = (id) => setPendingDelete({ isOpen: true, type: 'education', id });
  const handleDeleteProject = (id) => setPendingDelete({ isOpen: true, type: 'project', id });
  const handleDeleteSkill = (name, isTech) => setPendingDelete({ isOpen: true, type: 'skill', id: name, isTech });

  const executeDelete = () => {
    const { type, id, isTech } = pendingDelete;
    if (type === 'position') setUserProfile(p => ({...p, experience: p.experience.filter(e => e.id !== id)}));
    if (type === 'education') setUserProfile(p => ({...p, education: p.education.filter(e => e.id !== id)}));
    if (type === 'project') setUserProfile(p => ({...p, projects: p.projects.filter(e => e.id !== id)}));
    if (type === 'skill') {
      setUserProfile(p => ({
        ...p,
        technicalSkills: isTech ? p.technicalSkills.filter(s => s !== id) : p.technicalSkills,
        softSkills: !isTech ? p.softSkills.filter(s => s !== id) : p.softSkills
      }));
    }
    setPendingDelete({ isOpen: false, type: null, id: null, isTech: null });
  };

  const handleResumeDataImported = (importedFields) => {
    setUserProfile({
      ...defaultProfile,             // start from a clean slate
      ...importedFields,             // overwrite with everything the user selected
    });
  };

  const handleLinkedInDataImported = (parsedData) => {
    setUserProfile({
      ...defaultProfile,             // start from a clean slate
      ...(parsedData.profile || {}),
      linkedin: parsedData.profile?.linkedin || '',
      experience:        parsedData.positions       || [],
      education:         parsedData.education       || [],
      technicalSkills:   parsedData.skills?.technical || [],
      softSkills:        parsedData.skills?.soft      || [],
    });
  };

  return (
    <div className="pv-page w-full">
      <Toaster position="top-right" />
      <Navigation />

      <div className="pv-body flex">
        <Sidebar />

        {/* ── Main Content ── */}
        <main className="pv-main">

          {/* Sync Banner */}
          <div className="pv-linkedin-banner">
            <div className="flex items-center gap-2">
              <div className="pv-in-badge">in</div>
              <span className="pv-banner-text">Import your profile from a LinkedIn archive or Resume</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="pv-linkedin-btn" onClick={() => openModal('linkedinImport')}>
                Import from LinkedIn
              </button>
              <button
                className="pv-linkedin-btn"
                style={{ background: '#0f172a', color: '#fff' }}
                onClick={() => openModal('resumeImport')}
              >
                Import from Resume
              </button>
            </div>
          </div>

          {/* Profile Hero */}
          <div className="pv-hero-card">
            <div className="pv-hero-photo-wrap">
              <img src={profile.avatar} alt={profile.name} className="pv-hero-photo" />
            </div>
            <div className="pv-hero-info">
              <h1 className="pv-hero-name">{profile.name}</h1>
              <p className="pv-hero-title">{profile.title}</p>
              <div className="pv-hero-meta">
                <span className="pv-hero-meta-item"><MapPin size={13} /> {profile.location}</span>
                {profile.portfolio && (
                  <a
                    href={profile.portfolio?.startsWith('http') ? profile.portfolio : `https://${profile.portfolio}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pv-hero-meta-item pv-hero-link"
                  >
                    <Link2 size={13} /> Portfolio
                  </a>
                )}
                {profile.linkedin && (
                  <a
                    href={profile.linkedin?.startsWith('http') ? profile.linkedin : `https://${profile.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pv-hero-meta-item pv-hero-link"
                  >
                    <span className="pv-in-badge">in</span> LinkedIn
                  </a>
                )}
              </div>
            </div>
            <button className="pv-hero-edit" onClick={() => openModal('profileInfo')}><Pencil size={14} /></button>
          </div>

          {/* About */}
          <section className="pv-section">
            <div className="pv-section-header">
              <div className="pv-section-accent" />
              <h2 className="pv-section-title">About</h2>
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
                  <button className="pv-add-btn" onClick={() => openModal('position')}><Plus size={14} /> Add Position</button>
                </div>

                <div className="pv-exp-list">
                  {(profile.experience || []).map(exp => (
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
                        <div className="flex gap-2 ml-4">
                          <button className="text-slate-400 hover:text-blue-600 transition-colors bg-transparent border-none p-0 cursor-pointer" onClick={() => openModal('position', exp)}><Pencil size={14}/></button>
                          <button className="text-slate-400 hover:text-red-500 transition-colors bg-transparent border-none p-0 cursor-pointer" onClick={() => handleDeletePosition(exp.id)}><Trash2 size={14}/></button>
                        </div>
                      </div>
                      <ul className="pv-exp-bullets">
                        {(exp.bullets || []).map((b, i) => (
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
                  <button className="pv-add-btn" onClick={() => openModal('education')}><Plus size={14} /> Add Education</button>
                </div>
                <div className="pv-exp-list">
                  {(profile.education || []).map(edu => (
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
                        <div className="flex gap-2 ml-4">
                          <button className="text-slate-400 hover:text-blue-600 transition-colors bg-transparent border-none p-0 cursor-pointer" onClick={() => openModal('education', edu)}><Pencil size={14}/></button>
                          <button className="text-slate-400 hover:text-red-500 transition-colors bg-transparent border-none p-0 cursor-pointer" onClick={() => handleDeleteEducation(edu.id)}><Trash2 size={14}/></button>
                        </div>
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
                  <button className="pv-add-btn" onClick={() => openModal('skill')}><Plus size={14} /> Add Skill</button>
                </div>
                <div className="pv-card">
                  <p className="pv-skill-group-label">TECHNICAL</p>
                  <div className="pv-skill-tags">
                    {(profile.technicalSkills || []).map(s => (
                      <span key={s} className="pv-skill-tag">
                        {s} <button className="pv-skill-remove" onClick={() => handleDeleteSkill(s, true)}><X size={11} /></button>
                      </span>
                    ))}
                  </div>
                  <p className="pv-skill-group-label" style={{ marginTop: 18 }}>SOFT SKILLS</p>
                  <div className="pv-skill-tags">
                    {(profile.softSkills || []).map(s => (
                      <span key={s} className="pv-skill-tag">
                        {s} <button className="pv-skill-remove" onClick={() => handleDeleteSkill(s, false)}><X size={11} /></button>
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
              <button className="pv-add-btn" onClick={() => openModal('project')}><Plus size={14} /> Add Project</button>
            </div>
            {(profile.projects || []).map(proj => (
              <div className="pv-card pv-project-card" key={proj.id}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="pv-project-title m-0">{proj.title}</h3>
                  <div className="flex gap-2">
                    <button className="text-slate-400 hover:text-blue-600 transition-colors bg-transparent border-none p-0 cursor-pointer" onClick={() => openModal('project', proj)}><Pencil size={14}/></button>
                    <button className="text-slate-400 hover:text-red-500 transition-colors bg-transparent border-none p-0 cursor-pointer" onClick={() => handleDeleteProject(proj.id)}><Trash2 size={14}/></button>
                  </div>
                </div>
                <a href={`https://${proj.link}`} className="pv-project-link">
                  <ExternalLink size={12} /> {proj.link}
                </a>
                <p className="pv-project-desc">{proj.description}</p>
                {proj.image && (
                   <div style={{ marginTop: '12px', borderRadius: '8px', overflow: 'hidden', height: '140px' }}>
                     <img src={proj.image} alt={proj.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                   </div>
                )}
              </div>
            ))}
          </section>

        </main>
      </div>

      {/* Render Modals */}
      <ProfileInfoModal isOpen={modals.profileInfo} onClose={() => closeModal('profileInfo')} onSave={handleSaveProfileInfo} initialData={userProfile} />
      <PositionModal isOpen={modals.position} onClose={() => closeModal('position')} onSave={handleSavePosition} initialData={editingData.position} />
      <ProjectModal isOpen={modals.project} onClose={() => closeModal('project')} onSave={handleSaveProject} initialData={editingData.project} />
      <SkillModal isOpen={modals.skill} onClose={() => closeModal('skill')} onSave={handleAddSkill} />
      <EducationModal isOpen={modals.education} onClose={() => closeModal('education')} onSave={handleSaveEducation} initialData={editingData.education} />
      <DeleteConfirmModal isOpen={pendingDelete.isOpen} onClose={() => setPendingDelete({isOpen: false, type: null, id: null})} onConfirm={executeDelete} itemId={pendingDelete.id} />
      <LinkedInImportModal isOpen={modals.linkedinImport} onClose={() => closeModal('linkedinImport')} onImportComplete={handleLinkedInDataImported} />
      <ResumeImportModal   isOpen={modals.resumeImport}   onClose={() => closeModal('resumeImport')}   onImportComplete={handleResumeDataImported} />

    </div>
  );
};

export default ProfileView;
