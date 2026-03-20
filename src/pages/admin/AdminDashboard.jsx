import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="page">
      <h2>Admin Panel</h2>
      <div className="card">
        <p className="muted">Manage master data and administrative operations from one place.</p>
        <ul className="hero-list">
          <li><Link to="/admin/degrees">Degree Master</Link></li>
          <li><Link to="/admin/skills">Technical Language/Skill Master</Link></li>
          <li><Link to="/admin/employees">All Employees</Link></li>
          <li><Link to="/admin/users">Users</Link></li>
        </ul>
      </div>
    </div>
  );
}
