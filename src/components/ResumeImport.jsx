import React, { useState, useRef } from 'react';
import { X, FileText, UploadCloud, Loader2, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { parseResumeFile } from '../utils/parseResume';
import './ResumeImport.css';

// Friendly labels for each detected field key
const FIELD_LABELS = {
  name:             'Full Name',
  title:            'Job Title / Headline',
  summary:          'About / Summary',
  location:         'Location',
  email:            'Email',
  phone:            'Phone',
  technicalSkills:  'Technical Skills',
  experience:       'Work Experience',
  education:        'Education',
  certifications:   'Certifications',
  projects:         'Projects',
};

const formatPreview = (key, value) => {
  if (Array.isArray(value)) {
    if (value.length === 0) return '—';
    if (typeof value[0] === 'string') return value.slice(0, 4).join(', ') + (value.length > 4 ? '…' : '');
    // Objects (experience, education, projects)
    return value.map(v => v.role || v.school || v.degree || v.title || '').filter(Boolean).slice(0, 2).join(', ');
  }
  if (typeof value === 'string') return value.length > 120 ? value.slice(0, 120) + '…' : value;
  return String(value);
};

export const ResumeImportModal = ({ isOpen, onClose, onImportComplete }) => {
  const [stage, setStage]             = useState('upload');   // 'upload' | 'processing' | 'preview' | 'error'
  const [isDragging, setIsDragging]   = useState(false);
  const [fileName, setFileName]       = useState('');
  const [errorMsg, setErrorMsg]       = useState('');
  const [parsed, setParsed]           = useState(null);       // { detected, missing, confidence }
  const [selected, setSelected]       = useState({});         // { fieldKey: true/false }
  const [lastFile, setLastFile]       = useState(null);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  // ── Helpers ──

  const resetToUpload = () => {
    setStage('upload');
    setFileName('');
    setErrorMsg('');
    setParsed(null);
    setSelected({});
    setLastFile(null);
    if (fileInputRef.current) fileInputRef.current.value = null;
  };

  const handleClose = () => {
    resetToUpload();
    onClose();
  };

  // ── File Processing ──

  const processFile = async (file) => {
    setLastFile(file);
    setFileName(file.name);
    setStage('processing');

    const toastId = toast.loading('Extracting text from resume…');
    try {
      const result = await parseResumeFile(file);
      toast.dismiss(toastId);

      if (result.confidence < 20) {
        toast.error('Very little data could be detected. Please fill manually or try another file.');
      }

      // Pre-select all detected fields
      const initialSelected = {};
      Object.keys(result.detected).forEach(k => { initialSelected[k] = true; });
      setSelected(initialSelected);
      setParsed(result);
      setStage('preview');
    } catch (err) {
      toast.error(err.message || 'Parsing failed.', { id: toastId });
      setErrorMsg(err.message || 'Parsing failed. Please try a different file.');
      setStage('error');
    }
  };

  // ── Drag & Drop Handlers ──

  const handleDragOver  = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = ()  => setIsDragging(false);
  const handleDrop      = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  // ── Confirm Import ──

  const handleConfirmImport = () => {
    if (!parsed) return;
    const toImport = {};
    Object.keys(selected).forEach(key => {
      if (selected[key] && parsed.detected[key] !== undefined) {
        toImport[key] = parsed.detected[key];
      }
    });
    onImportComplete(toImport);
    const count = Object.keys(toImport).length;
    toast.success(`${count} field${count !== 1 ? 's' : ''} imported from resume!`);
    handleClose();
  };

  const confidenceClass =
    parsed?.confidence >= 70 ? 'ri-confidence-high' :
    parsed?.confidence >= 40 ? 'ri-confidence-mid'  : 'ri-confidence-low';

  // ── Render ──

  return (
    <div className="ri-overlay">
      <div className="ri-card animate-slide-up">

        {/* Header */}
        <header className="ri-header">
          <div className="ri-title-block">
            <h2>Import from Resume</h2>
            <p>
              {stage === 'upload'     && 'Upload a PDF or DOCX resume to auto-fill your profile.'}
              {stage === 'processing' && 'Extracting and analyzing your resume…'}
              {stage === 'preview'    && 'Review and select the detected fields to import.'}
              {stage === 'error'      && 'Something went wrong during extraction.'}
            </p>
          </div>
          <button className="ri-close" onClick={handleClose}><X size={18} /></button>
        </header>

        {/* ── STAGE: Upload ── */}
        {stage === 'upload' && (
          <div className="ri-body">
            <div
              className={`ri-dropzone ${isDragging ? 'drag-active' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current.click()}
            >
              <input
                type="file"
                ref={fileInputRef}
                hidden
                accept=".pdf,.docx"
                onChange={handleFileChange}
              />
              <UploadCloud size={40} className="ri-drop-icon" />
              <p className="ri-drop-title">Click or drag your resume here</p>
              <p className="ri-drop-sub">Max file size: 5MB</p>
              <div className="ri-file-types">
                <span className="ri-badge ri-badge-pdf">PDF</span>
                <span className="ri-badge ri-badge-docx">DOCX</span>
              </div>
            </div>
          </div>
        )}

        {/* ── STAGE: Processing ── */}
        {stage === 'processing' && (
          <div className="ri-body" style={{ textAlign: 'center', padding: '60px 24px' }}>
            <Loader2 size={48} className="ri-spinner" style={{ color: '#0b59db' }} />
            <p style={{ marginTop: '16px', color: '#475569', fontSize: '14px' }}>
              Reading <strong>{fileName}</strong>…
            </p>
          </div>
        )}

        {/* ── STAGE: Error ── */}
        {stage === 'error' && (
          <div className="ri-body">
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <AlertTriangle size={48} style={{ color: '#dc2626', margin: '0 auto 12px' }} />
              <p style={{ color: '#0f172a', fontWeight: 600, marginBottom: '8px' }}>Extraction Failed</p>
              <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '24px' }}>{errorMsg}</p>
              <button
                className="pm-btn pm-btn-secondary"
                onClick={resetToUpload}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <RefreshCw size={14} /> Try Again
              </button>
            </div>
          </div>
        )}

        {/* ── STAGE: Preview Checklist ── */}
        {stage === 'preview' && parsed && (
          <>
            <div className="ri-body">
              {/* Confidence */}
              <div className="ri-preview-header">
                <FileText size={18} style={{ color: '#0b59db' }} />
                <span style={{ fontWeight: 600, fontSize: '14px' }}>Detected Fields</span>
                <span className={`ri-confidence-badge ${confidenceClass}`}>
                  {parsed.confidence}% match
                </span>
              </div>

              {/* Field checklist */}
              <div className="ri-checklist">
                {Object.keys(parsed.detected).map(key => (
                  <label
                    key={key}
                    className={`ri-check-item ${selected[key] ? 'selected' : ''}`}
                    onClick={() => setSelected(s => ({ ...s, [key]: !s[key] }))}
                  >
                    <input
                      type="checkbox"
                      checked={!!selected[key]}
                      onChange={() => {}} // controlled via label onClick
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="ri-field-label">{FIELD_LABELS[key] || key}</div>
                      <div className="ri-field-value">{formatPreview(key, parsed.detected[key])}</div>
                    </div>
                    {selected[key] && <CheckCircle2 size={16} style={{ color: '#16a34a', flexShrink: 0 }} />}
                  </label>
                ))}
              </div>

              {/* Missing fields warning */}
              {parsed.missing.length > 0 && (
                <div className="ri-missing-section">
                  <h4>⚠ Could not detect — fill manually</h4>
                  <div className="ri-missing-list">
                    {parsed.missing.map(m => (
                      <span key={m} className="ri-missing-tag">{m}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="ri-footer">
              <button className="pm-btn pm-btn-ghost" onClick={resetToUpload}>
                ← Upload Different File
              </button>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className="pm-btn pm-btn-ghost" onClick={handleClose}>Cancel</button>
                <button
                  className="pm-btn pm-btn-primary"
                  onClick={handleConfirmImport}
                  disabled={Object.values(selected).every(v => !v)}
                >
                  Import Selected
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
