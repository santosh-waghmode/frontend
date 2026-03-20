import { useEffect, useMemo, useState } from "react";
import Select from "react-select";
import { toast } from "react-toastify";
import api from "../api";

export default function SearchEmployees() {
  const [skills, setSkills] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [partTimeOnly, setPartTimeOnly] = useState(false);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .get("/admin/skills/active")
      .then((r) => setSkills(r.data))
      .catch(() => toast.error("Failed to load skills"));
  }, []);

  const skillOptions = useMemo(
    () => skills.map((s) => ({ value: s._id, label: `${s.name}${s.category ? ` (${s.category})` : ""}` })),
    [skills]
  );

  const search = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/employees/search", {
        params: {
          skillIds: selectedSkills.map((s) => s.value).join(","),
          availableForPartTime: partTimeOnly,
        },
      });
      setResults(data);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Search failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Search Employees</h2>
      <div className="card">
        <label>Technical Language / Skill (Multi Select)</label>
        <Select isMulti options={skillOptions} value={selectedSkills} onChange={setSelectedSkills} />

        <label className="checkbox-wrap mt-16">
          <input type="checkbox" checked={partTimeOnly} onChange={(e) => setPartTimeOnly(e.target.checked)} /> Available for Part-time only
        </label>

        <button onClick={search} disabled={loading}>{loading ? "Searching..." : "Search"}</button>
      </div>

      <div className="mt-16">
        <h3>Results ({results.length})</h3>
        {!results.length && <div className="empty-state">No employee records found for the selected filters.</div>}
        {results.map((e) => (
          <div className="card" key={e._id}>
            <h4>{e.fullName}</h4>
            <p><strong>Organization:</strong> {e.currentOrganization}</p>
            <p><strong>Total Experience:</strong> {e.totalExperienceYears} years</p>
            <p><strong>Availability:</strong> {e.availability}</p>
            <p><strong>Serving Notice Period:</strong> {e.servingNoticePeriod ? "Yes" : "No"}</p>
            <p><strong>Notice Period:</strong> {e.currentNoticePeriodDays} days</p>
            <p><strong>Proficient Skills Count:</strong> {e.proficientSkillsCount}</p>
            <p>
              <strong>Skills:</strong>{" "}
              {e.skills
                .map((s) => `${s?.skill?.name || "Unknown"} (${s.yearsOfExperience}y${s.proficient ? ", proficient" : ""})`)
                .join(", ")}
            </p>
            <p>
              <strong>Degree Details:</strong>{" "}
              {e.education.map((ed) => `${ed?.degree?.name || "Unknown"} (${ed.yearOfPassing})`).join(", ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
