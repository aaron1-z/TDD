import { Link, useNavigate } from 'react-router-dom';
import { getUser, clearAuthData, isAdmin } from '../utils/auth';
import '../styles/Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const user = getUser();
  const admin = isAdmin();

  const handleLogout = () => {
    clearAuthData();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          🍬 Sweet Shop
        </Link>
        <div className="navbar-menu">
          {user ? (
            <>
              <Link to="/" className="navbar-link">
                Home
              </Link>
              {admin && (
                <Link to="/admin" className="navbar-link">
                  Admin Panel
                </Link>
              )}
              <span className="navbar-user">Hello, {user.username}</span>
              <button onClick={handleLogout} className="navbar-button">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">
                Login
              </Link>
              <Link to="/register" className="navbar-link">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

