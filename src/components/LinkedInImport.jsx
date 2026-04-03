import React, { useState, useRef } from 'react';
import { X, UploadCloud, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { extractLinkedInZip, extractLinkedInSingleCSV } from '../utils/parseLinkedIn';
import './LinkedInImport.css';

export const LinkedInImportModal = ({ isOpen, onClose, onImportComplete }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = async (file) => {
    setIsProcessing(true);
    const toastId = toast.loading('Extracting and parsing LinkedIn data...');

    try {
      let importedData;

      if (file.name.endsWith('.zip')) {
        importedData = await extractLinkedInZip(file);
      } else if (file.name.endsWith('.csv')) {
        importedData = await extractLinkedInSingleCSV(file);
      } else {
        throw new Error('Unsupported file type. Please upload a .zip or .csv file.');
      }

      toast.success('Data imported successfully!', { id: toastId });
      onImportComplete(importedData);
      onClose();

    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Failed to parse file.', { id: toastId });
    } finally {
      setIsProcessing(false);
      // Reset input element safely
      if (fileInputRef.current) fileInputRef.current.value = null;
    }
  };

  return (
    <div className="li-overlay">
      <div className="li-card">
        <header className="li-header">
          <div className="li-title-block">
            <h2>Import from LinkedIn</h2>
            <p>Upload your data archive to instantly populate your profile.</p>
          </div>
          <button className="li-close" onClick={onClose} disabled={isProcessing}>
            <X size={18} />
          </button>
        </header>
        
        <div className="li-body">
          <div className="li-instructions">
            <h4>How to get your LinkedIn data:</h4>
            <ol>
              <li>Go to LinkedIn → <strong>Settings & Privacy</strong></li>
              <li>Select <strong>Data Privacy</strong> → <strong>Get a copy of your data</strong></li>
              <li>Select the <strong>Profile</strong> data box, then click <strong>Request archive</strong></li>
              <li>Wait approximately 10 minutes, download the <strong>ZIP</strong> file from your email, and upload it below.</li>
            </ol>
          </div>

          <div 
            className={`li-dropzone ${isDragging ? 'drag-active' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => !isProcessing && fileInputRef.current.click()}
          >
            <input 
              type="file" 
              accept=".zip,.csv" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={handleFileChange}
            />
            {isProcessing ? (
              <Loader2 size={36} className="li-drop-icon li-spinner mx-auto" />
            ) : (
              <UploadCloud size={36} className="li-drop-icon mx-auto" />
            )}
            <p className="li-drop-text">
              {isProcessing ? 'Processing archive...' : 'Click or drag your ZIP/CSV file here'}
            </p>
            {!isProcessing && <p className="li-drop-subtext">Max size 50MB. Safe, local processing.</p>}
          </div>
        </div>

        <div className="li-footer">
          <button className="pm-btn pm-btn-ghost" onClick={onClose} disabled={isProcessing}>
            Fill Manually
          </button>
        </div>
      </div>
    </div>
  );
};
