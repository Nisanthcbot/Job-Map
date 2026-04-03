import React, { useContext } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { NavLink, Link } from 'react-router-dom';
import { Search, Briefcase, Settings2, Bookmark, Navigation, ChevronRight } from 'lucide-react';
import { jobsData } from '../data/mockData';
import { Button, Badge } from '../components/ui';
import Sidebar from '../components/Sidebar';
import { SavedJobsContext } from '../context/SavedJobsContext';
import './MapView.css';

import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

// Fix Leaflet's default icon issue in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

const customMarkerIcon = new L.DivIcon({
  className: 'custom-div-icon',
  html: `<div class="marker-pin"></div><div class="marker-inner-icon"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg></div>`,
  iconSize: [30, 42],
  iconAnchor: [15, 42],
  popupAnchor: [0, -35]
});

const activeMarkerIcon = new L.DivIcon({
  className: 'custom-div-icon active-marker',
  html: `<div class="marker-pin active"></div><div class="marker-inner-icon"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg></div>`,
  iconSize: [40, 56],
  iconAnchor: [20, 56],
  popupAnchor: [0, -45]
});



const FloatingHeader = () => (
  <div className="floating-header flex items-center justify-between pointer-events-none">
    <div className="search-bar flex items-center bg-surface rounded-full shadow-md px-4 py-2 pointer-events-auto">
      <Search size={18} className="text-text-muted mr-3" />
      <input type="text" placeholder="Search location" className="border-none outline-none w-48 text-sm" />
      <div className="h-4 w-px bg-border mx-3"></div>
      <button className="flex items-center text-primary text-sm font-medium gap-1">
        <Navigation size={14} /> Current
      </button>
    </div>
    
    <div className="filters flex items-center gap-2 pointer-events-auto">
      <button className="filter-pill">Job role</button>
      <button className="filter-pill">Salary</button>
      <button className="filter-pill">Experience</button>
      <button className="icon-btn ml-2 bg-surface rounded-full p-2 shadow-sm"><Settings2 size={18} /></button>
    </div>
  </div>
);

const MapView = () => {
  // A coordinate in Manhattan / NY area as default
  const position = [40.7580, -73.9855];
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
    <div className="flex w-full h-full relative map-dark-teal-filter">
      <Sidebar />
      <div className="map-container relative flex-1">
        <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }} zoomControl={false}>
          {/* Using CartoDB Positron which we will tint with CSS to look dark teal */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />
          
          {jobsData.map(job => (
             <Marker 
               key={job.id} 
               position={[job.latitude, job.longitude]} 
               icon={job.id === "1" ? activeMarkerIcon : customMarkerIcon}
             >
               <Popup className="custom-popup" closeButton={false}>
                 <div className="p-3">
                   <div className="flex items-start justify-between mb-2 gap-4">
                     <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-slate-900 rounded-md flex items-center justify-center text-white shrink-0 shadow-sm">
                         {/* Fake logo placeholder */}
                         <div className="text-[10px] fold-bold">{job.company.substring(0,2)}</div>
                       </div>
                       <div>
                         <h4 className="font-bold text-sm text-slate-800 m-0 leading-tight">{job.title}</h4>
                         <p className="text-xs text-slate-500 m-0 uppercase tracking-wider">{job.company} • {job.location.split(',')[0]}</p>
                       </div>
                     </div>
                     <button 
                       onClick={(e) => handleSaveToggle(e, job)}
                       className="bg-transparent border-none p-1 cursor-pointer flex items-center justify-center shrink-0"
                     >
                       <Bookmark 
                         size={16} 
                         className={isJobSaved(job.id) ? "text-primary" : "text-slate-400"} 
                         fill={isJobSaved(job.id) ? "currentColor" : "none"}
                       />
                     </button>
                   </div>
                   <div className="flex items-center justify-between mt-3">
                     <div className="font-bold text-sm text-slate-800">{job.salary}</div>
                     <NavLink to={`/job/${job.id}`}>
                       <Button variant="primary" className="py-1.5 px-3 text-xs">View Details</Button>
                     </NavLink>
                   </div>
                 </div>
               </Popup>
             </Marker>
          ))}
        </MapContainer>
        
        <FloatingHeader />
        
        {/* Floating Job Cards at bottom */}
        <div className="floating-jobs flex gap-4 absolute bottom-6 left-6 right-6 overflow-x-auto pointer-events-auto pb-2">
           {jobsData.slice(1,3).map(job => (
             <div key={job.id} className="job-card-mini bg-surface rounded-xl p-4 shadow-lg shrink-0 flex-col justify-between cursor-pointer border border-border">
               <div className="flex justify-between items-start mb-6">
                 {job.badges.includes("Hot") ? (
                   <span className="badge badge-hot text-[10px] px-2 py-0.5 rounded">HOT</span>
                 ) : (
                   <span className="badge badge-default text-[10px] px-2 py-0.5 rounded">NEW</span>
                 )}
                 <span className="text-xs text-text-muted">1d ago</span>
               </div>
               <div>
                 <h4 className="font-bold text-base mb-1">{job.title}</h4>
                 <p className="text-sm text-text-muted mb-4">{job.company} • {job.location}</p>
                 <div className="flex justify-between items-center text-primary font-bold">
                   {job.salary}
                   <ChevronRight size={18} className="text-text-muted" />
                 </div>
               </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default MapView;
