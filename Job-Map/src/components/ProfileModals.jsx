import React, { useState, useEffect } from 'react';
import { X, Save, Trash2, AlertTriangle } from 'lucide-react';
import './ProfileView.css'; 

export const PositionModal = ({ isOpen, onClose, onSave, data }) => {
  const [formData, setFormData] = useState({
    role: '',
    company: '',
    period: '',
    current: false,
    description: ''
  });

  useEffect(() => {
    if (data) setFormData(data);
    else setFormData({ role: '', company: '', period: '', current: false, description: '' });
  }, [data, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="pv-modal-overlay">
      <div className="pv-modal-card">
        <div className="pv-modal-header">
          <h2 className="pv-section-title">{data ? 'Edit Experience' : 'Add Experience'}</h2>
          <button className="pv-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="pv-modal-body">
          <div className="pv-form-group">
            <label>Job Title</label>
            <input value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} placeholder="e.g. Senior Software Engineer" />
          </div>
          <div className="pv-form-group">
            <label>Company</label>
            <input value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} placeholder="e.g. Google" />
          </div>
          <div className="pv-form-row">
            <div className="pv-form-group">
              <label>Time Period</label>
              <input value={formData.period} onChange={e => setFormData({...formData, period: e.target.value})} placeholder="e.g. Jan 2022 - Present" />
            </div>
          </div>
          <div className="pv-form-group">
            <label>Description</label>
            <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows={4} placeholder="What did you achieve?" />
          </div>
        </div>
        <div className="pv-modal-footer">
          <button className="pv-btn-cancel" onClick={onClose}>Cancel</button>
          <button className="pv-btn-save" onClick={() => onSave(formData)}>
            <Save size={16} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export const ProjectModal = ({ isOpen, onClose, onSave, data }) => {
  const [formData, setFormData] = useState({ title: '', link: '', description: '' });

  useEffect(() => {
    if (data) setFormData(data);
    else setFormData({ title: '', link: '', description: '' });
  }, [data, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="pv-modal-overlay">
      <div className="pv-modal-card">
        <div className="pv-modal-header">
          <h2 className="pv-section-title">{data ? 'Edit Project' : 'Add Project'}</h2>
          <button className="pv-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="pv-modal-body">
          <div className="pv-form-group">
            <label>Project Title</label>
            <input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. E-commerce Platform" />
          </div>
          <div className="pv-form-group">
            <label>Project Link</label>
            <input value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} placeholder="e.g. github.com/username/project" />
          </div>
          <div className="pv-form-group">
            <label>Description</label>
            <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} placeholder="Highlight key features..." />
          </div>
        </div>
        <div className="pv-modal-footer">
          <button className="pv-btn-cancel" onClick={onClose}>Cancel</button>
          <button className="pv-btn-save" onClick={() => onSave(formData)}>
            <Save size={16} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export const SkillModal = ({ isOpen, onClose, onSave, isTechnical }) => {
  const [skill, setSkill] = useState('');
  if (!isOpen) return null;

  return (
    <div className="pv-modal-overlay">
      <div className="pv-modal-card" style={{ maxWidth: 400 }}>
        <div className="pv-modal-header">
          <h2 className="pv-section-title">Add {isTechnical ? 'Technical' : 'Soft'} Skill</h2>
          <button className="pv-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="pv-modal-body">
          <div className="pv-form-group">
            <label>Skill Name</label>
            <input autoFocus value={skill} onChange={e => setSkill(e.target.value)} onKeyDown={e => e.key === 'Enter' && onSave(skill)} placeholder="e.g. TypeScript" />
          </div>
        </div>
        <div className="pv-modal-footer">
          <button className="pv-btn-save w-full justify-center" onClick={() => onSave(skill)}>Add Skill</button>
        </div>
      </div>
    </div>
  );
};

export const EducationModal = ({ isOpen, onClose, onSave, data }) => {
  const [formData, setFormData] = useState({ degree: '', school: '', year: '' });

  useEffect(() => {
    if (data) setFormData(data);
    else setFormData({ degree: '', school: '', year: '' });
  }, [data, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="pv-modal-overlay">
      <div className="pv-modal-card">
        <div className="pv-modal-header">
          <h2 className="pv-section-title">Education</h2>
          <button className="pv-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="pv-modal-body">
          <div className="pv-form-group">
            <label>Degree / Qualification</label>
            <input value={formData.degree} onChange={e => setFormData({...formData, degree: e.target.value})} placeholder="e.g. Master of Computer Science" />
          </div>
          <div className="pv-form-group">
            <label>Institution</label>
            <input value={formData.school} onChange={e => setFormData({...formData, school: e.target.value})} placeholder="e.g. IIT Madras" />
          </div>
          <div className="pv-form-group">
            <label>Year / Duration</label>
            <input value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} placeholder="e.g. 2018 - 2022" />
          </div>
        </div>
        <div className="pv-modal-footer">
          <button className="pv-btn-save w-full justify-center" onClick={() => onSave(formData)}>Save Education</button>
        </div>
      </div>
    </div>
  );
};

export const ProfileInfoModal = ({ isOpen, onClose, onSave, data }) => {
  const [formData, setFormData] = useState({ name: '', title: '', location: '', portfolio: '', linkedin: '', summary: '' });

  useEffect(() => {
    if (data) setFormData(data);
  }, [data, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="pv-modal-overlay">
      <div className="pv-modal-card" style={{ maxWidth: 600 }}>
        <div className="pv-modal-header">
          <h2 className="pv-section-title">Edit Basic Info</h2>
          <button className="pv-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="pv-modal-body">
          <div className="pv-form-row">
            <div className="pv-form-group">
              <label>Full Name</label>
              <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="pv-form-group">
              <label>Headline</label>
              <input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            </div>
          </div>
          <div className="pv-form-group">
            <label>Location</label>
            <input value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
          </div>
          <div className="pv-form-row">
            <div className="pv-form-group">
              <label>Portfolio URL</label>
              <input value={formData.portfolio} onChange={e => setFormData({...formData, portfolio: e.target.value})} />
            </div>
            <div className="pv-form-group">
              <label>LinkedIn URL</label>
              <input value={formData.linkedin} onChange={e => setFormData({...formData, linkedin: e.target.value})} />
            </div>
          </div>
          <div className="pv-form-group">
            <label>About Me (Bio)</label>
            <textarea value={formData.summary} onChange={e => setFormData({...formData, summary: e.target.value})} rows={5} />
          </div>
        </div>
        <div className="pv-modal-footer">
          <button className="pv-btn-save w-full justify-center" onClick={() => onSave(formData)}>Apply Changes</button>
        </div>
      </div>
    </div>
  );
};

export const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, title }) => {
  if (!isOpen) return null;
  return (
    <div className="pv-modal-overlay">
      <div className="pv-modal-card" style={{ maxWidth: 400, textAlign: 'center' }}>
        <div className="p-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-50 text-red-600 mb-4">
            <AlertTriangle size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">Delete Item?</h3>
          <p className="text-slate-500 text-sm mb-6">Are you sure you want to delete "{title}"? This action cannot be undone.</p>
          <div className="flex gap-3">
            <button className="pv-btn-cancel flex-1" onClick={onClose}>Cancel</button>
            <button className="pv-btn-save bg-red-600 hover:bg-red-700 flex-1 border-none" onClick={onConfirm}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
};
