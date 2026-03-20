import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="card">
        <h2>Professional Employee Management</h2>
        <p className="muted">Store employee profiles, technical skills, education, and availability in one place.</p>
        {user ? (
          <p>
            Logged in as <strong>{user.name}</strong> ({user.role})
          </p>
        ) : (
          <p className="muted">Please login to add and manage employee details.</p>
        )}
        <ul className="hero-list">
          <li>Search by technical language with multi-select</li>
          <li>Filter by part-time availability</li>
          {user?.role === "admin" && <li>Add employee details with education and skills</li>}
          {user?.role === "admin" && <li>Manage degree, skills, employees, and users from admin panel</li>}
          {user?.role === "viewer" && <li>Viewer role can search and review employee profiles only</li>}
        </ul>
      </div>
    </div>
  );
}
