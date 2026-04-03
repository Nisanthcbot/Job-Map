import React, { useContext } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Map, Bookmark, FileText, MessageSquare, List, User } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { SavedJobsContext } from '../context/SavedJobsContext';
import './Sidebar.css';

const Sidebar = () => {
  const { userProfile } = useProfile();
  const { savedJobs } = useContext(SavedJobsContext);

  return (
    <aside className="app-sidebar">

      {/* Live User mini-card → links to profile */}
      <Link to="/profile" className="sb-user-card">
        <div className="sb-user-avatar">
          {userProfile?.avatar ? (
            <img src={userProfile.avatar} alt={userProfile.name || 'User'} />
          ) : (
            <User size={28} />
          )}
        </div>
        <div className="sb-user-info">
          <span className="sb-user-name">{userProfile?.name || 'Your Name'}</span>
          <span className="sb-user-title">{userProfile?.title || 'Add a job title'}</span>
        </div>
      </Link>

      {/* Nav Menu */}
      <nav className="sb-menu">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `sb-menu-item${isActive ? ' sb-menu-item--active' : ''}`}
        >
          <Map size={17} />
          Map Discovery
        </NavLink>

        <NavLink
          to="/jobs"
          className={({ isActive }) => `sb-menu-item${isActive ? ' sb-menu-item--active' : ''}`}
        >
          <List size={17} />
          Job List
        </NavLink>

        <NavLink
          to="/saved"
          className={({ isActive }) => `sb-menu-item${isActive ? ' sb-menu-item--active' : ''}`}
        >
          <div className="sb-menu-label-wrap flex items-center justify-between w-full">
            <div className="flex items-center gap-[9px]">
              <Bookmark size={17} />
              Saved Roles
            </div>
            {savedJobs.length > 0 && (
              <span className="sb-count-badge">{savedJobs.length}</span>
            )}
          </div>
        </NavLink>

        <NavLink
          to="/applications"
          className={({ isActive }) => `sb-menu-item${isActive ? ' sb-menu-item--active' : ''}`}
        >
          <FileText size={17} />
          Applications
        </NavLink>

        <NavLink
          to="/messages"
          className={({ isActive }) => `sb-menu-item${isActive ? ' sb-menu-item--active' : ''}`}
        >
          <MessageSquare size={17} />
          Messages
        </NavLink>
      </nav>

      {/* Footer CTA */}
      <div className="sb-footer">
        <div className="sb-new-badge">
          <div className="sb-dot" />
          NEW OPPORTUNITIES
        </div>
        <p className="sb-new-text">
          {userProfile?.title?.includes('Developer') ? '12 new Developer' : '24 new UI Design'} roles found in your preferred radius today.
        </p>
        <button className="sb-post-btn">Post a Listing</button>
      </div>

    </aside>
  );
};

export default Sidebar;
