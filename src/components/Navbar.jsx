import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (["/login", "/access-denied"].includes(location.pathname)) {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Staff Management Portal</Link>
      </div>
      <div className="navbar-links">
        <Link to="/search">Search Employees</Link>
        {user?.role === "admin" && <Link to="/add-employee">Add Employee</Link>}
        {user?.role === "admin" && (
          <div className="dropdown">
            <span className="dropdown-toggle">Admin ▾</span>
            <div className="dropdown-menu">
              <Link to="/admin/degrees">Degrees</Link>
              <Link to="/admin/skills">Skills</Link>
              <Link to="/admin/employees">All Employees</Link>
              <Link to="/admin/users">Users</Link>
            </div>
          </div>
        )}
        {user ? (
          <button className="btn-link" onClick={handleLogout}>
            Logout ({user.name})
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
