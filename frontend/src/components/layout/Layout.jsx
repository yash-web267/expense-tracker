import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Button from '../ui/Button.jsx';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">
          <span className="navbar__logo">₹</span>
          Expense Tracker
        </NavLink>

        <nav className="navbar__nav">
          <NavLink to="/" end className="navbar__link">
            Dashboard
          </NavLink>
          <NavLink to="/transactions" className="navbar__link">
            Transactions
          </NavLink>
          <NavLink to="/transactions/new" className="navbar__link">
            Add New
          </NavLink>
          <NavLink to="/profile" className="navbar__link">
            Profile
          </NavLink>
        </nav>

        <div className="navbar__actions">
          <span className="navbar__user">{user?.name}</span>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
};

const Layout = () => (
  <div className="layout">
    <Navbar />
    <main className="layout__main">
      <Outlet />
    </main>
  </div>
);

export default Layout;
