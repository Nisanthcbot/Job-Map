import React, { useContext } from 'react';
import Navigation from '../components/Navigation';
import { useParams } from 'react-router-dom';
import { jobsData } from '../data/mockData';
import { Bookmark, MapPin, Building, Globe, CheckCircle2, Banknote } from 'lucide-react';
import { Button, Badge } from '../components/ui';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import { SavedJobsContext } from '../context/SavedJobsContext';
import './JobDetails.css';

const JobDetails = () => {
  const { id } = useParams();
  const job = jobsData.find(j => j.id === id) || jobsData[0]; // fallback to first job
  const { saveJob, removeJob, isJobSaved } = useContext(SavedJobsContext);
  
  const saved = isJobSaved(job.id);

  const handleSaveToggle = () => {
    if (saved) {
      removeJob(job.id);
    } else {
      saveJob(job);
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      <Navigation />
      
      <div className="flex-1 overflow-y-auto bg-bg p-8">
        <div className="max-w-6xl mx-auto details-layout">
          
          {/* Main Left Column */}
          <div className="flex-1 flex flex-col gap-6 w-full">
            <div className="card p-8 pb-10">
              <div className="details-layout" style={{ gap: '24px' }}>
                <div className="flex-1">
                  <div className="text-xs font-bold text-orange-600 uppercase tracking-wider flex items-center gap-2 mb-4">
                     <span className="w-2 h-2 rounded-full bg-orange-500"></span> NEW OPPORTUNITY
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-text mb-4">{job.title}</h1>
                  
                  <div className="flex flex-wrap items-center gap-6 text-sm mb-6">
                     <span className="flex items-center gap-2 text-text-muted font-medium"><Building size={18}/> {job.company}</span>
                     <span className="flex items-center gap-2 text-text-muted font-medium"><MapPin size={18}/> {job.location}</span>
                  </div>
                  
                  <div className="text-xl font-bold text-primary flex items-center gap-2"><Banknote size={20} /> {job.salary} <span className="text-sm font-medium text-text-muted">/yr</span></div>
                </div>
                
                <div className="actions-container">
                   <Button variant="primary" className="px-8 py-3 text-base">Apply Now</Button>
                   <button 
                     onClick={handleSaveToggle}
                     className={`w-12 h-12 rounded-lg flex items-center justify-center shadow-sm transition-colors shrink-0 border ${saved ? 'bg-primary/10 border-primary text-primary' : 'bg-slate-100 border-slate-200 text-text-muted hover:text-primary hover:bg-slate-200'}`}
                   >
                      <Bookmark size={20} fill={saved ? "currentColor" : "none"} />
                   </button>
                </div>
              </div>
              
              <div className="flex flex-col md-flex-row gap-4 mt-8">
                 <div className="flex-1 bg-slate-100 p-4 rounded-xl">
                    <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">EXPERIENCE LEVEL</div>
                    <div className="font-bold text-sm">Senior / Lead (5+ years)</div>
                 </div>
                 <div className="flex-1 bg-slate-100 p-4 rounded-xl">
                    <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">JOB TYPE</div>
                    <div className="font-bold text-sm">Full-time, Permanent</div>
                 </div>
                 <div className="flex-1 bg-slate-100 p-4 rounded-xl">
                    <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">POSTED</div>
                    <div className="font-bold text-sm">2 hours ago</div>
                 </div>
              </div>
            </div>
            
            <div className="card p-8">
              <h2 className="text-2xl font-bold mb-6">The Role</h2>
              <div className="prose text-text leading-relaxed text-sm mb-8 space-y-4">
                <p>We are looking for a Senior Product Designer to join our Core Experience team. In this role, you will be responsible for defining the future of how professionals discover and navigate complex geographic data sets.</p>
                <p>You'll work closely with engineering, product management, and our cartography experts to craft an interface that feels both powerful and invisible. We value clarity over cleverness and user empowerment above all else.</p>
              </div>
              
              <h2 className="text-2xl font-bold mb-6">Required Skills</h2>
              <div className="flex flex-wrap gap-3 mb-8">
                 <Badge variant="new" className="px-4 py-2 text-xs font-semibold bg-blue-100 text-primary">Product Strategy</Badge>
                 <Badge variant="new" className="px-4 py-2 text-xs font-semibold bg-blue-100 text-primary">Visual Design Systems</Badge>
                 <Badge variant="new" className="px-4 py-2 text-xs font-semibold bg-blue-100 text-primary">Geographic Data Visualization</Badge>
                 <Badge variant="new" className="px-4 py-2 text-xs font-semibold bg-blue-100 text-primary">Figma Expert</Badge>
                 <Badge variant="new" className="px-4 py-2 text-xs font-semibold bg-blue-50 text-slate-600">Prototyping</Badge>
                 <Badge variant="new" className="px-4 py-2 text-xs font-semibold bg-blue-50 text-slate-600">User Research</Badge>
                 <Badge variant="new" className="px-4 py-2 text-xs font-semibold bg-blue-50 text-slate-600">Interaction Design</Badge>
              </div>
              
              <h2 className="text-2xl font-bold mb-6">Key Responsibilities</h2>
              <ul className="space-y-4 mb-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-text leading-relaxed">Lead end-to-end design for JobMap's flagship Explorer module.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-text leading-relaxed">Mentor junior and mid-level designers on the team.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-text leading-relaxed">Establish and evolve our "The Editorial Explorer" design language.</span>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Right Sidebar */}
          <div className="sidebar-right">
            <div className="card p-6">
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-12 h-12 bg-slate-900 rounded flex items-center justify-center text-xs font-bold text-white text-center">
                    C/M
                 </div>
                 <div>
                   <h3 className="font-bold text-lg leading-tight mb-0.5">DesignFlow Systems</h3>
                   <p className="text-xs text-text-muted">Innovating the map experience</p>
                 </div>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-text-muted">Industry</span>
                  <span className="font-bold">SaaS / Mapping Tech</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-text-muted">Company Size</span>
                  <span className="font-bold">250 - 500 Employees</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-text-muted">Headquarters</span>
                  <span className="font-bold">San Francisco, CA</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-text-muted">Website</span>
                  <a href="#" className="font-bold text-primary hover:underline">designflow.io</a>
                </div>
              </div>
              
              <div className="bg-surface rounded-xl border border-border p-3 mt-8 mb-6 relative z-0">
                 <div className="text-xs font-bold tracking-tight mb-3 px-1">Office Location</div>
                 <div className="h-48 w-full rounded-lg overflow-hidden relative z-0 bg-slate-100">
                    <MapContainer center={[job.latitude || 37.7749, job.longitude || -122.4194]} zoom={12} style={{ height: '100%', width: '100%', zIndex: 1 }} zoomControl={false} dragging={false} scrollWheelZoom={false}>
                      <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
                      <Marker position={[job.latitude || 37.7749, job.longitude || -122.4194]} />
                    </MapContainer>
                 </div>
              </div>
              
              <Button variant="outline" className="w-full text-sm font-bold bg-surface">View Company Profile</Button>
            </div>
            
            <div className="card p-6 bg-transparent shadow-none px-0">
               <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">RELATED JOBS</h3>
               
               <div className="flex flex-col gap-4">
                 <div className="group cursor-pointer">
                   <h4 className="font-bold text-sm mb-1 group-hover:text-primary transition-colors">Visual Interaction Designer</h4>
                   <p className="text-xs text-text-muted">DesignFlow • San Francisco</p>
                 </div>
                 <div className="group cursor-pointer pt-2">
                   <h4 className="font-bold text-sm mb-1 group-hover:text-primary transition-colors">UX Researcher (Maps)</h4>
                   <p className="text-xs text-text-muted">DesignFlow • Remote</p>
                 </div>
               </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
