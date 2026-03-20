import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../api";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  const load = () => api.get("/admin/users").then((r) => setUsers(r.data));

  useEffect(() => {
    load().catch(() => toast.error("Failed to load users"));
  }, []);

  const toggleRole = async (u) => {
    try {
      const role = u.role === "admin" ? "viewer" : "admin";
      await api.put(`/admin/users/${u._id}`, { ...u, role });
      await load();
    } catch {
      toast.error("Failed to update role");
    }
  };

  const toggleActive = async (u) => {
    try {
      await api.put(`/admin/users/${u._id}`, { ...u, active: !u.active });
      await load();
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="page">
      <h2>Users</h2>
      <div className="card">
        {!users.length && <div className="empty-state">No user records available.</div>}
        {users.map((u) => (
          <div key={u._id} className="list-row">
            <span>{u.name} ({u.email}) | {u.role} | {u.active ? "Active" : "Inactive"}</span>
            <div className="list-actions">
              <button className="btn-secondary" onClick={() => toggleRole(u)}>Toggle Role</button>
              <button className={u.active ? "btn-danger" : "btn-secondary"} onClick={() => toggleActive(u)}>Toggle Active</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
