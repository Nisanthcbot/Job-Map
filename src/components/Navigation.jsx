import React from 'react';
import { NavLink } from 'react-router-dom';
import { Settings2, Bell, User } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import './Navigation.css';

const Navigation = () => {
  const { userProfile } = useProfile();

  return (
    <nav className="top-nav w-full flex items-center justify-between">
      <div className="flex items-center gap-6">
        <div className="logo font-bold text-primary text-xl">JobMap</div>
        <div className="nav-links flex items-center gap-4">
          <NavLink to="/"        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Map View</NavLink>
          <NavLink to="/jobs"    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Job List</NavLink>
          <NavLink to="/saved"   className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Saved</NavLink>
          <NavLink to="/messages" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Messages</NavLink>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="icon-btn"><Bell size={20} /></button>
        <button className="icon-btn"><Settings2 size={20} /></button>

        {/* Live profile avatar — navigates to /profile */}
        <NavLink to="/profile" style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <div className="avatar" style={{ cursor: 'pointer' }}>
            {userProfile?.avatar
              ? <img src={userProfile.avatar} alt={userProfile?.name || 'User'} />
              : <User size={20} />}
          </div>
        </NavLink>
      </div>
    </nav>
  );
};

export default Navigation;
