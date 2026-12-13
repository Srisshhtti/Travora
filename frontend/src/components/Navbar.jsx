import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const handleLogout = () => { logout(); closeMenu(); navigate('/'); };
  const navClass = ({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`;

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="Travora home">
          <span className="brand-mark">t.</span><span>travora<span className="brand-period">.</span></span>
        </Link>
        <button className="mobile-menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
        <div className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}>
          <NavLink to="/" end className={navClass} onClick={closeMenu}>Explore</NavLink>
          {user ? <>
            <NavLink to="/dashboard" className={navClass} onClick={closeMenu}>My trips</NavLink>
            <NavLink to="/generate" className={navClass} onClick={closeMenu}>Trip planner</NavLink>
            <NavLink to="/profile" className={navClass} onClick={closeMenu}>Profile</NavLink>
            <button className="nav-signup nav-logout" onClick={handleLogout}>Log out</button>
          </> : <>
            <NavLink to="/login" className={navClass} onClick={closeMenu}>Log in</NavLink>
            <Link to="/register" className="nav-signup" onClick={closeMenu}>Start planning <span aria-hidden="true">↗</span></Link>
          </>}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
