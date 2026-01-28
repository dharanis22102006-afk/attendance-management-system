import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Attendance = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState(""); // ✅ NEW
  const [year, setYear] = useState("");
  const [section, setSection] = useState("");
  const [records, setRecords] = useState([]);
  const [editing, setEditing] = useState(false);

  /* =========================
     FETCH ATTENDANCE
  ========================= */
  const fetchAttendance = async () => {
    if (!search || !year || !section) {
      alert("Enter name/register no, year and section");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/attendance?search=${encodeURIComponent(
          search
        )}&year=${encodeURIComponent(year)}&section=${section}`
      );
      const data = await res.json();
      setRecords(data);
      setEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  /* =========================
     HANDLE EDIT
  ========================= */
  const handleChange = (sIdx, pIdx, value) => {
    const updated = [...records];
    updated[sIdx].periods[pIdx] = value;
    setRecords(updated);
  };

  /* =========================
     SAVE TO DB
  ========================= */
  const saveAttendance = async () => {
    try {
      for (let rec of records) {
        await fetch(
          `http://localhost:5000/api/attendance/${rec._id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ periods: rec.periods }),
          }
        );
      }
      alert("Attendance updated successfully");
      setEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="profile-box">
          <div className="profile-icon">👤</div>
          <p>Staff</p>
        </div>

        <div className="nav-item" onClick={() => navigate("/dashboard")}>🏠 Home</div>
        <div className="nav-item" onClick={() => navigate("/timetable")}>📅 Time table</div>
        <div className="nav-item active">✅ Attendance</div>

        <button className="logout" onClick={() => navigate("/")}>⏻ Sign out</button>
      </aside>

      {/* MAIN */}
      <main className="main">
        <h2>Attendance</h2>

        {/* FILTER */}
        <div className="filter">
          {/* ✅ SEARCH */}
          <input
            placeholder="Student Name / Register No"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="">Select Year</option>
            <option>I st Year</option>
            <option>II nd Year</option>
            <option>III rd Year</option>
            <option>IV th Year</option>
          </select>

          <select value={section} onChange={(e) => setSection(e.target.value)}>
            <option value="">Section</option>
            <option>A</option>
            <option>B</option>
            <option>C</option>
          </select>

          <button onClick={fetchAttendance}>Search</button>
        </div>

        {/* TABLE */}
        {records.length > 0 && (
          <>
            <table className="table">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Name</th>
                  <th>Register No</th>
                  {[1,2,3,4,5,6,7].map(p => (
                    <th key={p}>P{p}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {records.map((r, sIdx) => (
                  <tr key={r._id}>
                    <td>{sIdx + 1}</td>
                    <td>{r.name}</td>
                    <td>{r.registerNo}</td>

                    {r.periods.map((p, pIdx) => (
                      <td key={pIdx}>
                        {editing ? (
                          <select
                            value={p}
                            onChange={(e) =>
                              handleChange(sIdx, pIdx, e.target.value)
                            }
                          >
                            <option>Present</option>
                            <option>Absent</option>
                            <option>OD</option>
                          </select>
                        ) : (
                          p
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            {!editing ? (
              <button className="edit" onClick={() => setEditing(true)}>
                ✏️ Edit
              </button>
            ) : (
              <button className="save" onClick={saveAttendance}>
                💾 Save
              </button>
            )}
          </>
        )}
      </main>

      {/* STYLES */}
      <style>{`
        .dashboard { display: flex; height: 100vh; background:#eef4fb }
        .sidebar {
          width:240px; background:#3f6f8f; color:#fff;
          padding:20px; display:flex; flex-direction:column
        }
        .nav-item {
          padding:12px; margin:8px 0; background:#5b88a6;
          border-radius:10px; cursor:pointer
        }
        .nav-item.active { background:#7fb3d5 }
        .logout { margin-top:auto; background:#d73a49; color:#fff; border:none; padding:12px; border-radius:10px }
        .main { flex:1; padding:30px; overflow:auto }
        .filter input, .filter select, .filter button { margin-right:10px; padding:8px }
        table { width:100%; border-collapse:collapse; margin-top:20px }
        th, td { border:1px solid #ccc; padding:8px; text-align:center }
        th { background:#d9ebfb }
        .edit, .save { margin-top:15px; padding:10px 16px }
      `}</style>
    </div>
  );
};

export default Attendance;
