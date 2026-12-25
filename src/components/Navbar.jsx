import { NavLink } from 'react-router-dom';

function Navbar() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#63b3ed' : '#e2e8f0',
    fontWeight: isActive ? 'bold' : 'normal',
    padding: '8px 16px',
    borderRadius: '6px',
    backgroundColor: isActive ? 'rgba(99, 179, 237, 0.1)' : 'transparent',
    transition: 'all 0.2s',
  });

  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        height: '64px',
        backgroundColor: '#2d3748',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      <NavLink
        to="/"
        style={{ color: 'white', fontSize: '1.3rem', fontWeight: 'bold' }}
      >
        📚 BookShelf
      </NavLink>

      <div style={{ display: 'flex', gap: '4px' }}>
        <NavLink to="/" end style={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/books" style={linkStyle}>
          Buku
        </NavLink>
        <NavLink to="/about" style={linkStyle}>
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;