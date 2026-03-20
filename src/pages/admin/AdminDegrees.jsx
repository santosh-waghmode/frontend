import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../api";

export default function AdminDegrees() {
  const [list, setList] = useState([]);
  const [name, setName] = useState("");

  const load = () => api.get("/admin/degrees").then((r) => setList(r.data));

  useEffect(() => {
    load().catch(() => toast.error("Failed to load degrees"));
  }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/degrees", { name });
      setName("");
      await load();
      toast.success("Degree added");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add degree");
    }
  };

  const toggle = async (item) => {
    try {
      await api.put(`/admin/degrees/${item._id}`, { active: !item.active, name: item.name });
      await load();
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="page">
      <h2>Degree Master</h2>
      <form className="card" onSubmit={add}>
        <label>Degree Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />
        <button type="submit">Add Degree</button>
      </form>

      <div className="card mt-16">
        <h3>All Degrees</h3>
        {!list.length && <div className="empty-state">No degree records available.</div>}
        {list.map((d) => (
          <div key={d._id} className="list-row">
            <span>{d.name}</span>
            <button className={d.active ? "btn-danger" : "btn-secondary"} onClick={() => toggle(d)}>{d.active ? "Deactivate" : "Activate"}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
