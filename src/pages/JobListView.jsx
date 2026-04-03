import React, { useContext } from 'react';
import Navigation from '../components/Navigation';
import { jobsData } from '../data/mockData';
import { Filter, Bookmark, Users, ChevronDown, ListFilter, Image as ImageIcon, MapPin, Search } from 'lucide-react';
import { Button, Badge } from '../components/ui';
import { SavedJobsContext } from '../context/SavedJobsContext';
import Sidebar from '../components/Sidebar';
import './JobListView.css';

const JobListView = () => {
  const { saveJob, removeJob, isJobSaved } = useContext(SavedJobsContext);
  
  const handleSaveToggle = (e, job) => {
    e.preventDefault();
    e.stopPropagation();
    if (isJobSaved(job.id)) {
      removeJob(job.id);
    } else {
      saveJob(job);
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      <Navigation />
      
      <div className="flex flex-1 overflow-hidden bg-bg">
        <Sidebar />
        
        {/* Left Sidebar Filters */}
        <div className="filters-sidebar p-6 overflow-y-auto w-72 shrink-0">
          <div className="card mb-6">
            <h3 className="text-lg font-bold mb-4">Refine Discovery</h3>
            
            <div className="mb-6">
              <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">Category</h4>
              <label className="flex items-center gap-3 mb-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="checked-bg-primary" />
                <span className="text-sm font-medium">Design & Creative</span>
              </label>
              <label className="flex items-center gap-3 mb-2 cursor-pointer">
                <input type="checkbox" />
                <span className="text-sm font-medium">Engineering</span>
              </label>
              <label className="flex items-center gap-3 mb-2 cursor-pointer">
                <input type="checkbox" />
                <span className="text-sm font-medium">Marketing</span>
              </label>
            </div>
            
            <div className="mb-6">
              <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">Salary Range</h4>
              <div className="h-1 bg-border rounded-full mb-3 relative">
                <div className="absolute left-0 top-0 h-full w-2/3 bg-primary rounded-full"></div>
                <div className="absolute left-2/3 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-2 border-white shadow"></div>
              </div>
              <div className="flex justify-between text-xs text-text-muted font-medium">
                <span>$40k</span>
                <span>$180k+</span>
              </div>
            </div>
            
            <div className="mb-6">
              <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">Experience</h4>
              <div className="select-box relative border border-border rounded-md px-3 py-2 flex justify-between items-center bg-surface cursor-pointer">
                <span className="text-sm font-medium">Senior Level (5+ yrs)</span>
                <ChevronDown size={16} className="text-text-muted"/>
              </div>
            </div>
            
            <Button variant="primary" className="w-full justify-center">Apply Filters</Button>
          </div>
          
          {/* Weekly Digest Ad */}
          <div className="digest-card rounded-xl overflow-hidden relative h-40 text-white p-5 flex flex-col justify-end">
            <div className="absolute inset-0 bg-primary opacity-80 mix-blend-multiply"></div>
            <div className="relative z-10">
              <div className="text-[10px] font-bold tracking-wider mb-1">WEEKLY DIGEST</div>
              <div className="font-bold text-sm leading-tight">Finding Your Space in Remote Teams</div>
            </div>
          </div>
        </div>
        
        {/* Main Content List */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-1 tracking-tight">Available Opportunities</h1>
                <p className="text-text-muted">Showing 124 curated positions in New York</p>
              </div>
              <div className="flex gap-2">
                <button className="icon-btn bg-surface p-2 rounded shadow-sm text-primary"><Filter size={18}/></button>
                <button className="icon-btn bg-surface p-2 rounded shadow-sm"><ListFilter size={18}/></button>
              </div>
            </div>
            
            <div className="flex flex-col gap-4">
              {jobsData.map(job => (
                <div key={job.id} className="card relative hover:border-primary cursor-pointer transition-colors group">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-bg-alt rounded-lg flex items-center justify-center shrink-0 border border-border">
                       <ImageIcon size={24} className="text-text-muted" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <div className="text-sm font-bold text-primary flex items-center gap-2">
                           {job.company} <span className="w-1 h-1 rounded-full bg-border"></span> <span className="text-text-muted font-normal text-xs">4.2 miles away</span>
                        </div>
                         <div className="flex items-center gap-3">
                           {job.badges.includes("Hot") && <Badge variant="hot">HOT</Badge>}
                           <button 
                             onClick={(e) => handleSaveToggle(e, job)}
                             className="bg-transparent border-none p-0 cursor-pointer flex items-center justify-center shrink-0"
                           >
                             <Bookmark 
                               size={18} 
                               className={`transition-colors ${isJobSaved(job.id) ? 'text-primary' : 'text-text-muted group-hover:text-primary'}`} 
                               fill={isJobSaved(job.id) ? "currentColor" : "none"} 
                             />
                           </button>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold mb-3">{job.title}</h3>
                      <div className="flex items-center gap-6 text-sm text-text-muted mb-4">
                        <span className="flex items-center gap-1.5"><MapPin size={16} className="text-text" /> {job.location}</span>
                        <span className="flex items-center gap-1.5"><span className="text-text font-bold">$</span> {job.salary}</span>
                        <span className="flex items-center gap-1.5"><Users size={16} className="text-text" /> {job.location.includes("Hybrid") ? "Hybrid" : job.location.includes("Remote") ? "Remote Friendly" : "On-site"}</span>
                      </div>
                      <div className="flex gap-2">
                        {job.badges.filter(b => b !== "Hot" && b !== "New").map(b => (
                          <Badge key={b}>{b}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="mt-8 flex justify-center">
                 <Button variant="outline" className="rounded-full bg-surface">
                   <div className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center mr-2">
                     <span style={{marginTop:'-2px'}}>+</span>
                   </div> 
                   Explore More Positions
                 </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobListView;
