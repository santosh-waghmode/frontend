import { Link } from "react-router-dom";

export default function AccessDenied() {
  return (
    <div className="page form-page">
      <div className="card">
        <h2>Access Denied</h2>
        <p className="muted">You do not have permission to access this page.</p>
        <Link to="/" style={{ textDecoration: "none" }}>
          <button type="button">Back to Home</button>
        </Link>
      </div>
    </div>
  );
}