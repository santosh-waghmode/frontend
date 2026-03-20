import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../api";

export default function AdminSkills() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: "", category: "Language" });

  const load = () => api.get("/admin/skills").then((r) => setList(r.data));

  useEffect(() => {
    load().catch(() => toast.error("Failed to load skills"));
  }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/skills", form);
      setForm({ name: "", category: "Language" });
      await load();
      toast.success("Skill added");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add skill");
    }
  };

  const toggle = async (item) => {
    try {
      await api.put(`/admin/skills/${item._id}`, {
        name: item.name,
        category: item.category,
        active: !item.active,
      });
      await load();
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="page">
      <h2>Technical Language/Skill Master</h2>
      <form className="card" onSubmit={add}>
        <label>Skill Name</label>
        <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />

        <label>Category</label>
        <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
          <option>Language</option>
          <option>Framework</option>
          <option>Database</option>
          <option>Cloud/DevOps</option>
          <option>Tool</option>
        </select>

        <button type="submit">Add Skill</button>
      </form>

      <div className="card mt-16">
        <h3>All Skills</h3>
        {!list.length && <div className="empty-state">No skill records available.</div>}
        {list.map((s) => (
          <div key={s._id} className="list-row">
            <span>{s.name} {s.category ? `(${s.category})` : ""}</span>
            <button className={s.active ? "btn-danger" : "btn-secondary"} onClick={() => toggle(s)}>{s.active ? "Deactivate" : "Activate"}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
