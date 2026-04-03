import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import Sidebar from '../components/Sidebar';
import {
  Map, Bookmark, FileText, MessageSquare,
  Plus, X, Link2, MapPin,
  Pencil, Camera, ExternalLink, Trash2
} from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { PositionModal, ProjectModal, SkillModal, EducationModal, ProfileInfoModal, DeleteConfirmModal } from '../components/ProfileModals';
import { ResumeImportModal } from '../components/ResumeImport';
import { Toaster } from 'react-hot-toast';
import './ProfileView.css';

const ProfileView = () => {
  const { userProfile, setUserProfile } = useProfile();
  const [modalType, setModalType] = useState(null);
  const [editData, setEditData] = useState(null);
  const [deleteData, setDeleteData] = useState(null);

  const openModal = (type, data = null) => {
    setModalType(type);
    setEditData(data);
  };

  const closeModal = () => {
    setModalType(null);
    setEditData(null);
  };

  const handleSaveInfo = (data) => {
    setUserProfile(prev => ({ ...prev, ...data }));
    closeModal();
  };

  const handleSavePosition = (data) => {
    setUserProfile(prev => {
      const exp = [...prev.experience];
      if (editData) {
        const idx = exp.findIndex(e => e.id === editData.id);
        exp[idx] = data;
      } else {
        exp.push({ ...data, id: Date.now() });
      }
      return { ...prev, experience: exp };
    });
    closeModal();
  };

  const handleSaveProject = (data) => {
    setUserProfile(prev => {
      const projs = [...prev.projects];
      if (editData) {
        const idx = projs.findIndex(p => p.id === editData.id);
        projs[idx] = data;
      } else {
        projs.push({ ...data, id: Date.now() });
      }
      return { ...prev, projects: projs };
    });
    closeModal();
  };

  const handleSaveSkill = (skill, isTechnical) => {
    if (!skill) return closeModal();
    setUserProfile(prev => {
      const key = isTechnical ? 'technicalSkills' : 'softSkills';
      if (prev[key].includes(skill)) return prev;
      return { ...prev, [key]: [...prev[key], skill] };
    });
    closeModal();
  };

  const handleSaveEducation = (data) => {
    setUserProfile(prev => {
      const edu = [...prev.education];
      if (editData) {
        const idx = edu.findIndex(e => e.id === editData.id);
        edu[idx] = data;
      } else {
        edu.push({ ...data, id: Date.now() });
      }
      return { ...prev, education: edu };
    });
    closeModal();
  };

  const handleDelete = (id, type) => {
    setUserProfile(prev => {
      const list = [...prev[type]];
      return { ...prev, [type]: list.filter(item => item.id !== id) };
    });
    setDeleteData(null);
  };

  const handleDeleteSkill = (skill, isTechnical) => {
    setUserProfile(prev => {
      const key = isTechnical ? 'technicalSkills' : 'softSkills';
      return { ...prev, [key]: prev[key].filter(s => s !== skill) };
    });
  };

  const handleResumeImport = (data) => {
    setUserProfile(prev => ({ ...prev, ...data }));
    closeModal();
  };

  return (
    <div className="pv-page">
      <Toaster position="top-right" />
      <Navigation />

      <div className="pv-body flex">
        <Sidebar className="shrink-0" />

        <main className="pv-main flex-1 overflow-y-auto">
          {/* Resume Import Banner */}
          <div className="pv-linkedin-banner mb-6">
            <div className="pv-linkedin-left">
              <div className="pv-linkedin-logo bg-primary"><FileText size={20} /></div>
              <div>
                <p className="pv-linkedin-title">Import from Resume</p>
                <p className="pv-linkedin-sub">Instantly populate your profile from a PDF or DOCX file.</p>
              </div>
            </div>
            <button className="pv-linkedin-btn" onClick={() => openModal('resume')}>Upload Resume</button>
          </div>

          {/* Profile Hero */}
          <div className="pv-hero-card mb-6">
            <div className="pv-hero-photo-wrap">
              <img src={userProfile.avatar} alt={userProfile.name} className="pv-hero-photo" />
              <button className="pv-hero-cam"><Camera size={13} /></button>
            </div>
            <div className="pv-hero-info">
              <h1 className="pv-hero-name">{userProfile.name}</h1>
              <p className="pv-hero-title">{userProfile.title}</p>
              <div className="pv-hero-meta">
                <span className="pv-hero-meta-item"><MapPin size={13} /> {userProfile.location}</span>
                {userProfile.portfolio && (
                  <a href={userProfile.portfolio} target="_blank" rel="noreferrer" className="pv-hero-meta-item pv-hero-link">
                    <Link2 size={13} /> Portfolio
                  </a>
                )}
                {userProfile.linkedin && (
                  <a href={userProfile.linkedin} target="_blank" rel="noreferrer" className="pv-hero-meta-item pv-hero-link">
                    <span className="pv-in-badge">in</span> LinkedIn
                  </a>
                )}
              </div>
            </div>
            <button className="pv-hero-edit" onClick={() => openModal('info', userProfile)}><Pencil size={14} /></button>
          </div>

          <div className="pv-two-col">
            <div className="pv-left-col">
              {/* Summary */}
              <section className="pv-section mb-6">
                <div className="pv-section-header">
                  <div className="pv-section-accent" />
                  <h2 className="pv-section-title">About Me</h2>
                </div>
                <div className="pv-card">
                  <p className="pv-summary-text">{userProfile.summary}</p>
                </div>
              </section>

              {/* Experience */}
              <section className="pv-section mb-6">
                <div className="pv-section-header">
                  <div className="pv-section-accent" />
                  <h2 className="pv-section-title">Experience</h2>
                  <button className="pv-add-btn" onClick={() => openModal('position')}><Plus size={14} /> Add Position</button>
                </div>
                <div className="pv-exp-list">
                  {(userProfile.experience || []).map(exp => (
                    <div className="pv-card pv-exp-card" key={exp.id}>
                      <div className="pv-exp-top">
                        <div className="pv-exp-icon"><FileText size={18} /></div>
                        <div className="pv-exp-meta">
                          <span className="pv-exp-role">{exp.role}</span>
                          <span className="pv-exp-company">{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`pv-exp-period ${exp.current ? 'pv-exp-period--current' : ''}`}>{exp.period}</span>
                          <button className="text-slate-400 hover:text-primary transition-colors" onClick={() => openModal('position', exp)}><Pencil size={13} /></button>
                          <button className="text-slate-400 hover:text-red-500 transition-colors" onClick={() => setDeleteData({ id: exp.id, type: 'experience', title: exp.role })}><Trash2 size={13} /></button>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 line-clamp-3">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section className="pv-section mb-6">
                <div className="pv-section-header">
                  <div className="pv-section-accent" />
                  <h2 className="pv-section-title">Education</h2>
                  <button className="pv-add-btn" onClick={() => openModal('education')}><Plus size={14} /> Add Education</button>
                </div>
                <div className="pv-exp-list">
                  {(userProfile.education || []).map(edu => (
                    <div className="pv-card pv-exp-card" key={edu.id}>
                      <div className="pv-exp-top">
                        <div className="pv-exp-icon"><Bookmark size={18} /></div>
                        <div className="pv-exp-meta">
                          <span className="pv-exp-role">{edu.degree}</span>
                          <span className="pv-exp-company">{edu.school}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="pv-exp-period">{edu.year}</span>
                          <button className="text-slate-400 hover:text-primary transition-colors" onClick={() => openModal('education', edu)}><Pencil size={13} /></button>
                          <button className="text-slate-400 hover:text-red-500 transition-colors" onClick={() => setDeleteData({ id: edu.id, type: 'education', title: edu.degree })}><Trash2 size={13} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="pv-right-col">
              {/* Skills */}
              <section className="pv-section mb-6">
                <div className="pv-section-header">
                  <h2 className="pv-section-title">Skills</h2>
                  <button className="pv-add-btn" onClick={() => openModal('skill', true)}><Plus size={14} /> Add Skill</button>
                </div>
                <div className="pv-card">
                  <p className="pv-skill-group-label">TECHNICAL</p>
                  <div className="pv-skill-tags">
                    {(userProfile.technicalSkills || []).map(s => (
                      <span key={s} className="pv-skill-tag">
                        {s} <button className="pv-skill-remove" onClick={() => handleDeleteSkill(s, true)}><X size={11} /></button>
                      </span>
                    ))}
                  </div>
                  <p className="pv-skill-group-label mt-4">SOFT SKILLS</p>
                  <div className="pv-skill-tags">
                    {(userProfile.softSkills || []).map(s => (
                      <span key={s} className="pv-skill-tag">
                        {s} <button className="pv-skill-remove" onClick={() => handleDeleteSkill(s, false)}><X size={11} /></button>
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              {/* Projects */}
              <section className="pv-section">
                <div className="pv-section-header">
                  <h2 className="pv-section-title">Projects</h2>
                  <button className="pv-add-btn" onClick={() => openModal('project')}><Plus size={14} /> Add Project</button>
                </div>
                {(userProfile.projects || []).map(proj => (
                  <div className="pv-card pv-project-card mb-4" key={proj.id}>
                    <div className="flex justify-between items-start mb-2">
                       <h3 className="pv-project-title m-0">{proj.title}</h3>
                       <div className="flex gap-2">
                          <button className="text-slate-400 hover:text-primary transition-colors" onClick={() => openModal('project', proj)}><Pencil size={12} /></button>
                          <button className="text-slate-400 hover:text-red-500 transition-colors" onClick={() => setDeleteData({ id: proj.id, type: 'projects', title: proj.title })}><Trash2 size={12} /></button>
                       </div>
                    </div>
                    {proj.link && (
                      <a href={`https://${proj.link}`} target="_blank" rel="noreferrer" className="pv-project-link">
                        <ExternalLink size={12} /> {proj.link}
                      </a>
                    )}
                    <p className="pv-project-desc">{proj.description}</p>
                  </div>
                ))}
              </section>
            </div>
          </div>
        </main>
      </div>

      {/* Modals */}
      <PositionModal isOpen={modalType === 'position'} onClose={closeModal} onSave={handleSavePosition} data={editData} />
      <ProjectModal isOpen={modalType === 'project'} onClose={closeModal} onSave={handleSaveProject} data={editData} />
      <SkillModal isOpen={modalType === 'skill'} onClose={closeModal} onSave={(skill) => handleSaveSkill(skill, editData)} isTechnical={editData} />
      <EducationModal isOpen={modalType === 'education'} onClose={closeModal} onSave={handleSaveEducation} data={editData} />
      <ProfileInfoModal isOpen={modalType === 'info'} onClose={closeModal} onSave={handleSaveInfo} data={editData} />
      <ResumeImportModal isOpen={modalType === 'resume'} onClose={closeModal} onImport={handleResumeImport} />
      <DeleteConfirmModal isOpen={!!deleteData} onClose={() => setDeleteData(null)} onConfirm={() => handleDelete(deleteData.id, deleteData.type)} title={deleteData?.title} />
    </div>
  );
};

export default ProfileView;
