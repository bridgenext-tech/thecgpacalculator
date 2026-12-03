"use client";
import { useState } from "react";

const SCALES = [4, 5, 7, 10, 12];

export default function SemesterCgpaCalculator({ title = "Worldwide Simple CGPA Calculator" }) {
  const [scale, setScale] = useState(4);
  const [values, setValues] = useState(["", "", "", ""]);

  const set = (i, v) => setValues((arr) => arr.map((x, idx) => (idx === i ? v : x)));
  const add = () => setValues((arr) => [...arr, ""]);
  const remove = (i) => setValues((arr) => (arr.length > 1 ? arr.filter((_, idx) => idx !== i) : arr));
  const reset = () => setValues(["", "", "", ""]);

  const nums = values.map((v) => parseFloat(v)).filter((n) => !Number.isNaN(n) && n >= 0 && n <= scale);
  const cgpa = nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;

  return (
    <div className="card calc">
      <h2>{title}</h2>
      <p className="sub">
        Select your grading scale and enter the GPA of each semester. CGPA =
        (GPA of semester 1 + GPA of semester 2 + … + GPA of semester n) ÷ n.
        {scale === 4 ? " The 4.0 scale is the Pakistani CGPA Calculator mode used by HEC universities." : ""}
      </p>
      <div style={{ marginBottom: 16, maxWidth: 320 }}>
        <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Grading Scale</label>
        <select value={scale} onChange={(e) => setScale(parseFloat(e.target.value))}>
          {SCALES.map((s) => (
            <option key={s} value={s}>{s.toFixed(1)}{s === 4 ? " — Pakistan / HEC" : ""}</option>
          ))}
        </select>
      </div>
      <table>
        <thead>
          <tr><th>Semester</th><th>GPA (out of {scale.toFixed(1)})</th><th style={{ width: 46 }}></th></tr>
        </thead>
        <tbody>
          {values.map((v, i) => (
            <tr key={i}>
              <td>Semester {i + 1}</td>
              <td>
                <input type="number" min="0" max={scale} step="0.01" placeholder="e.g. 3.50"
                  value={v} onChange={(e) => set(i, e.target.value)} />
              </td>
              <td>
                <button className="btn ghost small" onClick={() => remove(i)} aria-label="Remove semester">✕</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="btn-row">
        <button className="btn" onClick={add}>+ Add Semester</button>
        <button className="btn ghost" onClick={reset}>Reset</button>
      </div>
      <div className="result">
        <div>
          <div className="lbl">Your CGPA</div>
          <div className="big">{cgpa.toFixed(2)}</div>
        </div>
        <div>
          <div className="lbl">Semesters counted</div>
          <strong>{nums.length}</strong>
        </div>
      </div>
    </div>
  );
}
