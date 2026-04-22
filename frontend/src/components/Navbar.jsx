import { useNavigate } from 'react-router-dom';

const Navbar = ({ title }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar app-navbar px-4 py-2 mb-4">
      <span className="navbar-brand">
        🎓 Gisul
      </span>
      <div className="d-flex align-items-center gap-3">
        {user && (
          <span className="text-white-50 d-none d-sm-inline" style={{ fontSize: '.85rem' }}>
            👋 {user.name}
          </span>
        )}
        {user?.role?.toLowerCase() === 'student' && (
          <>
            <button
              className="btn btn-sm btn-outline-light"
              onClick={() => navigate('/catalog')}
            >
              Courses
            </button>
            <button
              className="btn btn-sm btn-outline-light"
              onClick={() => navigate('/student')}
            >
              My Dashboard
            </button>
          </>
        )}
        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
