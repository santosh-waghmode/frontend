import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../api";

export default function AdminEmployees() {
  const [employees, setEmployees] = useState([]);

  const load = () => api.get("/employees").then((r) => setEmployees(r.data));

  useEffect(() => {
    load().catch(() => toast.error("Failed to load employees"));
  }, []);

  const deactivate = async (id) => {
    try {
      await api.delete(`/employees/${id}`);
      await load();
      toast.success("Employee deactivated");
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="page">
      <h2>All Employees</h2>
      {!employees.length && <div className="empty-state">No employee records available.</div>}
      {employees.map((e) => (
        <div className="card" key={e._id}>
          <div className="list-row">
            <strong>{e.fullName}</strong>
            <button className={e.active ? "btn-danger" : "btn-secondary"} onClick={() => deactivate(e._id)}>{e.active ? "Deactivate" : "Inactive"}</button>
          </div>
          <p>{e.email} | {e.currentOrganization}</p>
          <p>Total Experience: {e.totalExperienceYears} years</p>
          <p>Availability: {e.availability}</p>
          <p>Proficient Skills: {e.proficientSkillsCount}</p>
        </div>
      ))}
    </div>
  );
}
