"use client";
import { useMemo, useState } from "react";
import { HEC_SCALE, UNIVERSITIES } from "../lib/data";

let idc = 0;
const newRow = () => ({ id: ++idc, course: "", credits: 3, grade: "A" });

export default function CourseCgpaCalculator({ showUniversity = false, title, sub, scale = HEC_SCALE, resultLabel = "Your CGPA" }) {
  const [university, setUniversity] = useState(UNIVERSITIES[0]);
  const [rows, setRows] = useState([newRow(), newRow(), newRow()]);

  const set = (id, key, val) =>
    setRows((r) => r.map((row) => (row.id === id ? { ...row, [key]: val } : row)));
  const add = () => setRows((r) => [...r, newRow()]);
  const remove = (id) => setRows((r) => (r.length > 1 ? r.filter((x) => x.id !== id) : r));
  const reset = () => setRows([newRow(), newRow(), newRow()]);

  const { cgpa, totalCredits, totalPoints } = useMemo(() => {
    let tc = 0, tp = 0;
    for (const row of rows) {
      const c = parseFloat(row.credits) || 0;
      const pts = scale.find((g) => g.grade === row.grade)?.points ?? 0;
      tc += c;
      tp += c * pts;
    }
    return { cgpa: tc > 0 ? tp / tc : 0, totalCredits: tc, totalPoints: tp };
  }, [rows]);

  return (
    <div className="card calc">
      <h2>{title || "CGPA Calculator"}</h2>
      <p className="sub">
        {sub || "Add your courses, credit hours and grades. CGPA = Total Grade Points Earned ÷ Total Credit Hours."}
      </p>

      {showUniversity && (
        <div style={{ marginBottom: 16, maxWidth: 460 }}>
          <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Select University</label>
          <select value={university} onChange={(e) => setUniversity(e.target.value)}>
            {UNIVERSITIES.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th style={{ width: 130 }}>Credit Hours</th>
            <th style={{ width: 130 }}>Grade</th>
            <th style={{ width: 46 }}></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <input
                  placeholder="e.g. Programming Fundamentals"
                  value={row.course}
                  onChange={(e) => set(row.id, "course", e.target.value)}
                />
              </td>
              <td>
                <input
                  type="number" min="0" step="0.5" value={row.credits}
                  onChange={(e) => set(row.id, "credits", e.target.value)}
                />
              </td>
              <td>
                <select value={row.grade} onChange={(e) => set(row.id, "grade", e.target.value)}>
                  {scale.map((g) => (
                    <option key={g.grade} value={g.grade}>{g.grade} ({Number.isInteger(g.points) ? g.points.toFixed(1) : g.points})</option>
                  ))}
                </select>
              </td>
              <td>
                <button className="btn ghost small" onClick={() => remove(row.id)} aria-label="Remove course">✕</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="btn-row">
        <button className="btn" onClick={add}>+ Add Course</button>
        <button className="btn ghost" onClick={reset}>Reset</button>
      </div>

      <div className="result">
        <div>
          <div className="lbl">{resultLabel}{showUniversity ? ` — ${university}` : ""}</div>
          <div className="big">{cgpa.toFixed(2)}</div>
        </div>
        <div>
          <div className="lbl">Total Credit Hours</div>
          <strong>{totalCredits}</strong>
        </div>
        <div>
          <div className="lbl">Total Grade Points</div>
          <strong>{totalPoints.toFixed(1)}</strong>
        </div>
      </div>
    </div>
  );
}
