import { useEffect, useMemo, useState } from "react";
import Select from "react-select";
import { toast } from "react-toastify";
import api from "../api";

const currentYear = new Date().getFullYear();

export default function AddEmployee() {
  const [degrees, setDegrees] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    currentOrganization: "",
    totalExperienceYears: 0,
    availability: "full-time",
    servingNoticePeriod: false,
    currentNoticePeriodDays: 0,
    education: [{ degree: "", yearOfPassing: currentYear }],
    skills: [],
  });

  useEffect(() => {
    const loadMasters = async () => {
      const [d, s] = await Promise.all([
        api.get("/admin/degrees/active"),
        api.get("/admin/skills/active"),
      ]);
      setDegrees(d.data);
      setSkills(s.data);
    };
    loadMasters().catch(() => toast.error("Failed to load master data"));
  }, []);

  const skillOptions = useMemo(
    () => skills.map((s) => ({ value: s._id, label: `${s.name}${s.category ? ` (${s.category})` : ""}` })),
    [skills]
  );

  const addEducation = () => setForm((f) => ({ ...f, education: [...f.education, { degree: "", yearOfPassing: currentYear }] }));

  const updateEducation = (index, key, value) => {
    setForm((f) => ({
      ...f,
      education: f.education.map((e, i) => (i === index ? { ...e, [key]: value } : e)),
    }));
  };

  const removeEducation = (index) => {
    setForm((f) => ({ ...f, education: f.education.filter((_, i) => i !== index) }));
  };

  const handleSkillSelect = (selected) => {
    const selectedIds = (selected || []).map((s) => s.value);
    setForm((f) => {
      const existing = new Map(f.skills.map((s) => [s.skill, s]));
      const newSkills = selectedIds.map((id) =>
        existing.get(id) || { skill: id, yearsOfExperience: 0, proficient: false }
      );
      return { ...f, skills: newSkills };
    });
  };

  const updateSkillDetail = (skillId, key, value) => {
    setForm((f) => ({
      ...f,
      skills: f.skills.map((s) => (s.skill === skillId ? { ...s, [key]: value } : s)),
    }));
  };

  const resetForm = () => {
    setForm({
      fullName: "",
      email: "",
      phone: "",
      currentOrganization: "",
      totalExperienceYears: 0,
      availability: "full-time",
      servingNoticePeriod: false,
      currentNoticePeriodDays: 0,
      education: [{ degree: "", yearOfPassing: currentYear }],
      skills: [],
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/employees", {
        ...form,
        totalExperienceYears: Number(form.totalExperienceYears),
        currentNoticePeriodDays: form.servingNoticePeriod ? Number(form.currentNoticePeriodDays) : 0,
        education: form.education.map((e) => ({ ...e, yearOfPassing: Number(e.yearOfPassing) })),
        skills: form.skills.map((s) => ({ ...s, yearsOfExperience: Number(s.yearsOfExperience) })),
      });
      toast.success("Employee added successfully");
      resetForm();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add employee");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Add Employee</h2>
      <form className="card" onSubmit={submit}>
        <div className="grid-2">
          <div>
            <label>Full Name</label>
            <input value={form.fullName} onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))} required />
          </div>
          <div>
            <label>Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} required />
          </div>
          <div>
            <label>Phone</label>
            <input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          </div>
          <div>
            <label>Current Organization</label>
            <input value={form.currentOrganization} onChange={(e) => setForm((f) => ({ ...f, currentOrganization: e.target.value }))} required />
          </div>
          <div>
            <label>Total Experience (Years)</label>
            <input type="number" min="0" step="0.1" value={form.totalExperienceYears} onChange={(e) => setForm((f) => ({ ...f, totalExperienceYears: e.target.value }))} required />
          </div>
          <div>
            <label>Availability</label>
            <select value={form.availability} onChange={(e) => setForm((f) => ({ ...f, availability: e.target.value }))}>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="both">Both</option>
            </select>
          </div>
        </div>

        <div className="mt-16">
          <h3>Degree Details</h3>
          {form.education.map((ed, idx) => (
            <div className="grid-3" key={`edu-${idx}`}>
              <div>
                <label>Degree</label>
                <select value={ed.degree} onChange={(e) => updateEducation(idx, "degree", e.target.value)} required>
                  <option value="">Select Degree</option>
                  {degrees.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
                </select>
              </div>
              <div>
                <label>Year of Passing</label>
                <input type="number" value={ed.yearOfPassing} onChange={(e) => updateEducation(idx, "yearOfPassing", e.target.value)} required />
              </div>
              <div className="row-end">
                <button className="btn-secondary" type="button" onClick={() => removeEducation(idx)} disabled={form.education.length === 1}>Remove</button>
              </div>
            </div>
          ))}
          <button className="btn-secondary" type="button" onClick={addEducation}>+ Add Degree</button>
        </div>

        <div className="mt-16">
          <h3>Technical Languages / Skills</h3>
          <Select
            isMulti
            options={skillOptions}
            value={skillOptions.filter((o) => form.skills.some((s) => s.skill === o.value))}
            onChange={handleSkillSelect}
            placeholder="Select one or more skills"
          />

          {form.skills.map((entry) => {
            const skillName = skills.find((s) => s._id === entry.skill)?.name || "Skill";
            return (
              <div key={entry.skill} className="grid-3 mt-16">
                <div>
                  <label>{skillName} Experience (Years)</label>
                  <input type="number" min="0" step="0.1" value={entry.yearsOfExperience} onChange={(e) => updateSkillDetail(entry.skill, "yearsOfExperience", e.target.value)} />
                </div>
                <div className="checkbox-wrap">
                  <label>
                    <input type="checkbox" checked={entry.proficient} onChange={(e) => updateSkillDetail(entry.skill, "proficient", e.target.checked)} /> Proficient
                  </label>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid-2 mt-16">
          <div className="checkbox-wrap">
            <label>
              <input type="checkbox" checked={form.servingNoticePeriod} onChange={(e) => setForm((f) => ({ ...f, servingNoticePeriod: e.target.checked }))} /> Serving Notice Period
            </label>
          </div>
          <div>
            <label>Current Notice Period (Days)</label>
            <input type="number" min="0" value={form.currentNoticePeriodDays} onChange={(e) => setForm((f) => ({ ...f, currentNoticePeriodDays: e.target.value }))} disabled={!form.servingNoticePeriod} />
          </div>
        </div>

        <button type="submit" disabled={loading}>{loading ? "Saving..." : "Save Employee"}</button>
      </form>
    </div>
  );
}
