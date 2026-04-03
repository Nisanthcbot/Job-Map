import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Map, Bookmark, FileText, MessageSquare, List } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="app-sidebar">

      {/* User mini-card → links to profile */}
      <Link to="/profile" className="sb-user-card">
        <div className="sb-user-avatar">
          <img
            src="https://ui-avatars.com/api/?name=Elena+Rodriguez&background=1e293b&color=fff&size=128"
            alt="Elena Rodriguez"
          />
        </div>
        <div className="sb-user-info">
          <span className="sb-user-name">Elena Rodriguez</span>
          <span className="sb-user-title">Senior Product Designer</span>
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
          to="/list"
          className={({ isActive }) => `sb-menu-item${isActive ? ' sb-menu-item--active' : ''}`}
        >
          <List size={17} />
          Job List
        </NavLink>

        <NavLink
          to="/saved"
          className={({ isActive }) => `sb-menu-item${isActive ? ' sb-menu-item--active' : ''}`}
        >
          <Bookmark size={17} />
          Saved Roles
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
          24 new UI Design roles found in your preferred radius today.
        </p>
        <button className="sb-post-btn">Post a Listing</button>
      </div>

    </aside>
  );
};

export default Sidebar;
