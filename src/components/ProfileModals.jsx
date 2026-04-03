import React, { useState, useRef, useEffect } from 'react';
import { X, Search, Image as ImageIcon, Briefcase, Calendar, GraduationCap, Building, AlertTriangle, Info, User, Camera, Link2 } from 'lucide-react';
import './ProfileModals.css';

// ── Generic Modal Wrapper ── 
const ModalWrapper = ({ isOpen, onClose, title, subtitle, children }) => {
  if (!isOpen) return null;

  return (
    <div className="pm-overlay">
      <div className="pm-card animate-slide-up">
        <header className="pm-header">
          <div className="pm-header-text">
            <h2 className="pm-title">{title}</h2>
            {subtitle && <p className="pm-subtitle">{subtitle}</p>}
          </div>
          <button className="pm-close-btn" onClick={onClose}><X size={16} /></button>
        </header>
        <div className="pm-body">
          {children}
        </div>
      </div>
    </div>
  );
};

// ── 1. Add Position Modal ──
export const PositionModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({
    role: '',
    company: '',
    startDate: '',
    endDate: '',
    current: false,
    description: ''
  });

  useEffect(() => {
    if (isOpen && initialData) {
      const parts = initialData.period ? initialData.period.split(' — ') : [];
      setFormData({
        role: initialData.role || '',
        company: initialData.company || '',
        startDate: parts[0] || '',
        endDate: parts[1] === 'PRESENT' ? '' : (parts[1] || ''),
        current: initialData.current || false,
        description: initialData.bullets ? initialData.bullets.join('\n') : ''
      });
    } else if (isOpen) {
      setFormData({ role: '', company: '', startDate: '', endDate: '', current: false, description: ''});
    }
  }, [isOpen, initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.role || !formData.company) return;
    onSave({
      id: initialData?.id || Date.now(),
      role: formData.role,
      company: formData.company,
      period: `${formData.startDate} — ${formData.current ? 'PRESENT' : formData.endDate}`,
      current: formData.current,
      bullets: formData.description.split('\n').filter(Boolean)
    });
    setFormData({ role: '', company: '', startDate: '', endDate: '', current: false, description: ''});
    onClose();
  };

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Add Position" subtitle="Enhance your professional map with a new role.">
      <form onSubmit={handleSubmit} className="pm-form">
        <div className="pm-form-group">
          <label>Job Title</label>
          <input required type="text" placeholder="e.g. Senior Cartographer" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="pm-input" />
        </div>
        
        <div className="pm-form-group">
          <label>Company Name</label>
          <div className="pm-input-icon-wrapper">
             <Building size={16} className="pm-input-icon" />
             <input required type="text" placeholder="Search companies..." value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className="pm-input pl-8" />
          </div>
        </div>

        <div className="pm-form-row">
          <div className="pm-form-group">
            <label>Start Date</label>
            <div className="pm-input-icon-wrapper">
              <input required type="text" placeholder="MM/YYYY" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} className="pm-input" />
              <Calendar size={16} className="pm-input-icon-right" />
            </div>
          </div>
          <div className="pm-form-group">
            <label>End Date</label>
            <div className="pm-input-icon-wrapper">
              <input type="text" placeholder="MM/YYYY" disabled={formData.current} value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} className="pm-input" />
              <Calendar size={16} className="pm-input-icon-right" />
            </div>
          </div>
        </div>

        <label className="pm-checkbox-wrapper">
          <input type="checkbox" checked={formData.current} onChange={e => setFormData({...formData, current: e.target.checked})} className="pm-checkbox" />
          I am currently working in this role
        </label>

        <div className="pm-form-group">
          <label>Description & Responsibilities</label>
          <textarea placeholder="Describe your impact, tools used, and key milestones..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="pm-textarea" rows={4}></textarea>
        </div>

        <div className="pm-footer">
          <button type="button" onClick={onClose} className="pm-btn pm-btn-secondary">Discard</button>
          <button type="submit" className="pm-btn pm-btn-primary">Add to Profile &gt;</button>
        </div>
      </form>
    </ModalWrapper>
  );
};

// ── 2. Add Project Modal ──
export const ProjectModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({ title: '', link: '', description: '' });
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isOpen && initialData) {
      setFormData({
        title: initialData.title || '',
        link: initialData.link ? `https://${initialData.link}` : '',
        description: initialData.description || ''
      });
      setImagePreview(initialData.image || null);
    } else if (isOpen) {
      setFormData({ title: '', link: '', description: '' });
      setImagePreview(null);
    }
  }, [isOpen, initialData]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title) return;
    onSave({
      id: initialData?.id || Date.now(),
      title: formData.title,
      link: formData.link.replace('https://', ''),
      description: formData.description,
      image: imagePreview
    });
    setFormData({ title: '', link: '', description: '' });
    setImagePreview(null);
    onClose();
  };

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Add New Project" subtitle="Showcase your best work on your map profile.">
      <form onSubmit={handleSubmit} className="pm-form">
        <div className="pm-form-group">
          <label>Project Title</label>
          <input required type="text" placeholder="e.g. Urban Logistics Dashboard" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="pm-input" />
        </div>

        <div className="pm-form-group">
          <label>Project URL</label>
          <input type="url" placeholder="https://github.com/username/project" value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} className="pm-input" />
        </div>

        <div className="pm-form-group">
          <label>Project Description</label>
          <textarea placeholder="Briefly describe your contributions and the technologies used..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="pm-textarea" rows={3}></textarea>
        </div>

        <div className="pm-form-group">
          <label>Thumbnail Preview</label>
          <div className="pm-upload-row">
            <div className="pm-upload-box" onClick={() => fileInputRef.current.click()}>
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="pm-preview-img" />
              ) : (
                <ImageIcon size={20} className="text-slate-400" />
              )}
            </div>
            <div className="pm-upload-text">
               <button type="button" className="pm-upload-link" onClick={() => fileInputRef.current.click()}>Upload image</button>
               <p>Recommended: 1200x630px JPG or PNG.</p>
               <input type="file" ref={fileInputRef} hidden accept="image/png, image/jpeg" onChange={handleImageChange} />
            </div>
          </div>
        </div>

        <div className="pm-footer mt-4">
          <button type="button" onClick={onClose} className="pm-btn pm-btn-ghost">Discard</button>
          <button type="submit" className="pm-btn pm-btn-primary">Save Project</button>
        </div>
      </form>
    </ModalWrapper>
  );
};

// ── 3. Add Skill Modal ──
export const SkillModal = ({ isOpen, onClose, onSave }) => {
  const [skill, setSkill] = useState('');
  const [category, setCategory] = useState('Technical'); // 'Technical' or 'Soft'

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!skill) return;
    onSave({ name: skill, category });
    setSkill('');
    onClose();
  };

  const handleSuggested = (name) => {
    setSkill(name);
  };

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Add Skill">
      <form onSubmit={handleSubmit} className="pm-form">
        <div className="pm-form-group">
          <label>Skill Name</label>
          <div className="pm-input-icon-wrapper">
             <Search size={16} className="pm-input-icon" />
             <input required type="text" placeholder="e.g., React, Project Management" value={skill} onChange={e => setSkill(e.target.value)} className="pm-input pl-8" />
          </div>
        </div>

        <div className="pm-form-group">
          <label>Category</label>
          <div className="pm-category-toggles">
            <button type="button" className={`pm-cat-btn ${category === 'Technical' ? 'active' : ''}`} onClick={() => setCategory('Technical')}>
              <Briefcase size={16} /> Technical
            </button>
            <button type="button" className={`pm-cat-btn ${category === 'Soft' ? 'active' : ''}`} onClick={() => setCategory('Soft')}>
              <GraduationCap size={16} /> Soft Skills
            </button>
          </div>
        </div>

        <div className="pm-form-group">
          <label className="text-xs tracking-wider uppercase">SUGGESTED FOR YOU</label>
          <div className="pm-suggested-pills">
            {['User Research', 'Agile', 'TypeScript'].map(s => (
              <button key={s} type="button" onClick={() => handleSuggested(s)} className="pm-pill">
                + {s}
              </button>
            ))}
          </div>
        </div>

        <div className="pm-footer" style={{ marginTop: '30px' }}>
          <button type="button" onClick={onClose} className="pm-btn pm-btn-outline">Cancel</button>
          <button type="submit" className="pm-btn pm-btn-primary">Add Skill</button>
        </div>
      </form>
    </ModalWrapper>
  );
};


// ── 4. Add Education Modal ──
export const EducationModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({ school: '', degree: '', startYear: '', endYear: '' });

  useEffect(() => {
    if (isOpen && initialData) {
      setFormData({
        school: initialData.school || '',
        degree: initialData.degree || '',
        startYear: '', 
        endYear: initialData.year ? initialData.year.replace('Class of ', '') : ''
      });
    } else if (isOpen) {
      setFormData({ school: '', degree: '', startYear: '', endYear: '' });
    }
  }, [isOpen, initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.school || !formData.degree) return;
    onSave({
      id: initialData?.id || Date.now(),
      school: formData.school,
      degree: formData.degree,
      year: `Class of ${formData.endYear || 'Unknown'}`,
    });
    setFormData({ school: '', degree: '', startYear: '', endYear: '' });
    onClose();
  };

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Add Education" subtitle="Share your academic milestones">
      <form onSubmit={handleSubmit} className="pm-form">
        <div className="pm-form-group">
          <label className="uppercase text-[10px] tracking-wider">Institution/University Name</label>
          <input required type="text" placeholder="e.g. Stanford University" value={formData.school} onChange={e => setFormData({...formData, school: e.target.value})} className="pm-input" />
        </div>

        <div className="pm-form-group">
          <label className="uppercase text-[10px] tracking-wider">Degree/Field of Study</label>
          <input required type="text" placeholder="e.g. Bachelor of Science in Computer Science" value={formData.degree} onChange={e => setFormData({...formData, degree: e.target.value})} className="pm-input" />
        </div>

        <div className="pm-form-row">
          <div className="pm-form-group">
            <label className="uppercase text-[10px] tracking-wider">Start Year</label>
            <div className="pm-input-icon-wrapper">
              <input type="text" placeholder="Select Year" value={formData.startYear} onChange={e => setFormData({...formData, startYear: e.target.value})} className="pm-input" />
              <Calendar size={16} className="pm-input-icon-right" />
            </div>
          </div>
          <div className="pm-form-group">
            <label className="uppercase text-[10px] tracking-wider">Graduation Year</label>
            <div className="pm-input-icon-wrapper">
              <input type="text" placeholder="Select Year" value={formData.endYear} onChange={e => setFormData({...formData, endYear: e.target.value})} className="pm-input" />
              <GraduationCap size={16} className="pm-input-icon-right" />
            </div>
          </div>
        </div>

        <div className="pm-footer mt-4 gap-4">
          <button type="submit" className="pm-btn pm-btn-primary flex-1">Save Education</button>
          <button type="button" onClick={onClose} className="pm-btn pm-btn-secondary flex-1">Cancel</button>
        </div>
      </form>
    </ModalWrapper>
  );
};

// ── 5. Delete Confirmation Modal ──
export const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, itemId }) => {
  if (!isOpen) return null;
  return (
    <div className="pm-overlay">
      <div className="pm-delete-card animate-slide-up">
        <div className="pm-delete-body">
          <div className="pm-alert-circle">
            <AlertTriangle size={28} />
          </div>
          <h2 className="pm-delete-title">Delete Item?</h2>
          <p className="pm-delete-text">
            Are you sure you want to delete this? This action cannot be undone.
          </p>
          <div className="pm-delete-actions">
            <button className="pm-btn pm-btn-outline-danger" onClick={onClose}>Cancel</button>
            <button className="pm-btn pm-btn-danger" onClick={onConfirm}>Delete</button>
          </div>
        </div>
        <div className="pm-delete-footer">
          <Info size={12} /> SYSTEM ACTION ID: #{itemId || '4402'}
        </div>
      </div>
    </div>
  );
};

// ── 6. Profile Info & Summary Modal ──
export const ProfileInfoModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({ name: '', title: '', location: '', portfolio: '', linkedin: '', summary: '' });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isOpen && initialData) {
      setFormData({
        name: initialData.name || '',
        title: initialData.title || '',
        location: initialData.location || '',
        portfolio: initialData.portfolio || '',
        linkedin: initialData.linkedin ? initialData.linkedin.replace('linkedin.com/in/', '') : '',
        summary: initialData.summary || ''
      });
      setAvatarPreview(initialData.avatar || null);
    }
  }, [isOpen, initialData]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleRemovePhoto = () => setAvatarPreview(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;
    onSave({
      ...formData,
      linkedin: formData.linkedin ? `linkedin.com/in/${formData.linkedin}` : '',
      avatar: avatarPreview
    });
    onClose();
  };

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Update Profile Info & About">
      <form onSubmit={handleSubmit} className="pm-form">

        <div className="pm-photo-section">
          <div className="pm-avatar-preview">
            {avatarPreview ? (
              <img src={avatarPreview} alt="Avatar" className="pm-avatar-img" />
            ) : (
              <User size={32} className="text-slate-400" />
            )}
          </div>
          <div className="pm-photo-actions">
            <div>
              <button type="button" className="pm-btn pm-btn-secondary" style={{ padding: '8px 14px', marginRight: '10px' }} onClick={() => fileInputRef.current.click()}>Upload New Photo</button>
              <button type="button" className="pm-btn pm-btn-ghost" style={{ padding: '8px 14px', color: '#0f172a' }} onClick={handleRemovePhoto}>Remove</button>
              <p>JPG, GIF or PNG. Max size 2MB.</p>
              <input type="file" ref={fileInputRef} hidden accept="image/png, image/jpeg, image/gif" onChange={handleImageChange} />
            </div>
          </div>
        </div>

        <div className="pm-info-section"><h3 className="pm-section-label">Profile Information</h3></div>
        
        <div className="pm-form-row">
          <div className="pm-form-group">
            <label>Name</label>
            <input required type="text" placeholder="e.g. Alex Sterling" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="pm-input" />
          </div>
          <div className="pm-form-group">
            <label>Current Job Title</label>
            <input required type="text" placeholder="e.g. Senior GIS Analyst" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="pm-input" />
          </div>
        </div>

        <div className="pm-form-row">
          <div className="pm-form-group">
            <label>Location</label>
            <input type="text" placeholder="e.g. Seattle, WA" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="pm-input" />
          </div>
          <div className="pm-form-group">
            <label>Portfolio URL</label>
            <div className="pm-input-icon-wrapper">
              <Link2 size={16} className="pm-input-icon" />
              <input type="text" placeholder="https://portfolio.com" value={formData.portfolio} onChange={e => setFormData({...formData, portfolio: e.target.value})} className="pm-input pl-8" />
            </div>
          </div>
        </div>

        <div className="pm-form-group">
          <label>LinkedIn URL</label>
          <div className="pm-input-icon-wrapper">
            <span style={{position:'absolute', left: '12px', fontSize: '13px', color: '#0077b5', fontWeight: 'bold'}}>in</span>
            <input type="text" placeholder="username" value={formData.linkedin} onChange={e => setFormData({...formData, linkedin: e.target.value})} className="pm-input pl-8" />
          </div>
        </div>

        <div className="pm-summary-section"><h3 className="pm-section-label">About</h3></div>
        
        <div className="pm-form-group">
          <label>Summary / About</label>
          <textarea required placeholder="Write a brief overview of your skills and experience..." value={formData.summary} onChange={e => setFormData({...formData, summary: e.target.value})} className="pm-textarea" rows={5}></textarea>
        </div>

        <div className="pm-footer mt-4">
          <button type="button" onClick={onClose} className="pm-btn pm-btn-ghost">Cancel</button>
          <button type="submit" className="pm-btn pm-btn-primary">Save Changes</button>
        </div>
      </form>
    </ModalWrapper>
  );
};
