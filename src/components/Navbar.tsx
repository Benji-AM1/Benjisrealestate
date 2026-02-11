import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export const Navbar = () => {
  const { user, loginAs, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar-wrap">
      <nav className="navbar">
        <Link to="/" className="brand">Benji's <span>Estate</span></Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">☰</button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {['/', '/listings', '/about', '/contact', '/blog'].map((path) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)}>
              {path === '/' ? 'Home' : path.replace('/', '').replace(/^./, (v) => v.toUpperCase())}
            </NavLink>
          ))}
          {user?.role === 'landlord' && <NavLink to="/dashboard/landlord">Landlord Dashboard</NavLink>}
          {user?.role === 'tenant' && <NavLink to="/dashboard/tenant">Tenant Dashboard</NavLink>}
        </div>
        <div className="auth-actions">
          {!user ? (
            <>
              <button onClick={() => loginAs('tenant')} className="ghost">Demo Tenant</button>
              <button onClick={() => loginAs('landlord')}>Demo Landlord</button>
            </>
          ) : (
            <>
              <small>{user.name} ({user.role})</small>
              <button onClick={logout} className="ghost">Logout</button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};
