import React, { useState } from 'react';
import { FileUp, X, CheckCircle, AlertCircle, Loader2, FileText } from 'lucide-react';
import { extractTextFromPDF, extractTextFromDOCX, parseResumeText } from '../utils/parseResume';
import toast from 'react-hot-toast';

export const ResumeImportModal = ({ isOpen, onClose, onImport }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [parsedData, setParsedData] = useState(null);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setParsedData(null);
    }
  };

  const handleParse = async () => {
    if (!file) return;
    setLoading(true);
    try {
      let text = '';
      if (file.name.endsWith('.pdf')) {
        text = await extractTextFromPDF(file);
      } else if (file.name.endsWith('.docx')) {
        text = await extractTextFromDOCX(file);
      } else {
        throw new Error('Unsupported file format. Please upload PDF or DOCX.');
      }

      const data = parseResumeText(text);
      setParsedData(data);
      toast.success('Resume parsed successfully!');
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Failed to parse resume.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pv-modal-overlay">
      <div className="pv-modal-card" style={{ maxWidth: 500 }}>
        <div className="pv-modal-header">
          <h2 className="pv-section-title">Import from Resume</h2>
          <button className="pv-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        
        <div className="pv-modal-body">
          {!parsedData ? (
            <div className="resume-upload-zone">
              <input type="file" id="resume-file" accept=".pdf,.docx" onChange={handleFileChange} className="hidden" />
              <label htmlFor="resume-file" className="resume-drop-label">
                <FileUp size={40} className="mb-3 text-primary" />
                <p className="font-bold">{file ? file.name : 'Click to upload Resume'}</p>
                <p className="text-xs text-slate-500">PDF or DOCX supported</p>
              </label>
              
              {file && (
                <button 
                  className="pv-btn-save w-full mt-4 justify-center" 
                  onClick={handleParse}
                  disabled={loading}
                >
                  {loading ? <Loader2 className="animate-spin" /> : 'Start Parsing'}
                </button>
              )}
            </div>
          ) : (
            <div className="resume-preview-zone">
              <div className="flex items-center gap-3 p-3 bg-green-50 text-green-700 rounded-lg mb-4">
                <CheckCircle size={20} />
                <span className="text-sm font-medium">Ready to import profile data</span>
              </div>
              
              <div className="resume-preview-list">
                <div className="preview-item"><strong>Name:</strong> {parsedData.name}</div>
                <div className="preview-item"><strong>Email:</strong> {parsedData.email}</div>
                <div className="preview-item"><strong>Skills:</strong> {parsedData.technicalSkills.length} found</div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button className="pv-btn-cancel flex-1" onClick={() => setParsedData(null)}>Back</button>
                <button className="pv-btn-save flex-1 justify-center" onClick={() => onImport(parsedData)}>
                  Import Now
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
