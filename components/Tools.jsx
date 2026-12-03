"use client";
import { useState } from "react";

export function CgpaToPercentage() {
  const [cgpa, setCgpa] = useState("");
  const v = parseFloat(cgpa);
  const pct = !Number.isNaN(v) && v >= 0 && v <= 4 ? (v / 4) * 100 : null;
  return (
    <div className="card calc">
      <h2>CGPA to Percentage Converter</h2>
      <p className="sub">Enter your CGPA on the 4.0 scale to get the approximate equivalent percentage.</p>
      <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>CGPA (out of 4.0)</label>
      <input type="number" min="0" max="4" step="0.01" placeholder="e.g. 3.40" value={cgpa}
        onChange={(e) => setCgpa(e.target.value)} style={{ maxWidth: 260 }} />
      {pct !== null && (
        <div className="result">
          <div>
            <div className="lbl">Equivalent Percentage (approx.)</div>
            <div className="big">{pct.toFixed(1)}%</div>
          </div>
        </div>
      )}
    </div>
  );
}

export function PercentageToCgpa() {
  const [pctIn, setPctIn] = useState("");
  const v = parseFloat(pctIn);
  const cgpa = !Number.isNaN(v) && v >= 0 && v <= 100 ? (v / 100) * 4 : null;
  return (
    <div className="card calc">
      <h2>Percentage / Marks to CGPA Converter</h2>
      <p className="sub">Enter your percentage marks to get the approximate equivalent CGPA on the 4.0 scale.</p>
      <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Percentage (%)</label>
      <input type="number" min="0" max="100" step="0.1" placeholder="e.g. 78" value={pctIn}
        onChange={(e) => setPctIn(e.target.value)} style={{ maxWidth: 260 }} />
      {cgpa !== null && (
        <div className="result">
          <div>
            <div className="lbl">Equivalent CGPA (approx.)</div>
            <div className="big">{cgpa.toFixed(2)}</div>
          </div>
        </div>
      )}
    </div>
  );
}

const GPA_SCALES = [4, 5, 7, 10, 12, 20];

export function CgpaToGpa() {
  const [value, setValue] = useState("");
  const [from, setFrom] = useState("10");
  const v = parseFloat(value);
  const f = parseFloat(from);
  const valid = !Number.isNaN(v) && v >= 0 && v <= f;
  const ratio = valid ? v / f : 0;
  return (
    <div className="card calc">
      <h2>CGPA to GPA Converter</h2>
      <p className="sub">
        Enter your CGPA and select the scale it is on. Your result is converted
        to every common GPA scale, the way universities abroad compare grades.
      </p>
      <div className="grid-2">
        <div>
          <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Your CGPA</label>
          <input type="number" min="0" step="0.01" placeholder="e.g. 8.2" value={value}
            onChange={(e) => setValue(e.target.value)} />
        </div>
        <div>
          <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Your CGPA scale</label>
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            {GPA_SCALES.map((s) => (
              <option key={s} value={s}>{s.toFixed(1)} scale</option>
            ))}
          </select>
        </div>
      </div>
      {valid && (
        <>
          <div className="result">
            <div>
              <div className="lbl">GPA on 4.0 Scale</div>
              <div className="big">{(ratio * 4).toFixed(2)}</div>
            </div>
            <div>
              <div className="lbl">Percentage (approx.)</div>
              <strong>{(ratio * 100).toFixed(1)}%</strong>
            </div>
          </div>
          <table>
            <thead>
              <tr><th>Scale</th><th>Your GPA</th></tr>
            </thead>
            <tbody>
              {GPA_SCALES.map((s) => (
                <tr key={s}>
                  <td>{s.toFixed(1)}</td>
                  <td>{(ratio * s).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="sub" style={{ marginTop: 10 }}>
            Conversion is proportional: GPA = CGPA ÷ your scale × target scale.
            Some universities use their own conversion tables, so always check
            the requirements of the university you are applying to.
          </p>
        </>
      )}
    </div>
  );
}

export function AttendanceCalculator() {
  const [total, setTotal] = useState("");
  const [attended, setAttended] = useState("");
  const t = parseFloat(total), a = parseFloat(attended);
  const valid = !Number.isNaN(t) && !Number.isNaN(a) && t > 0 && a >= 0 && a <= t;
  const pct = valid ? (a / t) * 100 : null;
  const need75 = valid ? Math.max(0, Math.ceil((0.75 * t - a) / 0.25)) : 0;
  return (
    <div className="card calc">
      <h2>Attendance Percentage Calculator</h2>
      <p className="sub">Enter total classes held and classes you attended.</p>
      <div className="grid-2">
        <div>
          <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Total classes</label>
          <input type="number" min="0" placeholder="e.g. 40" value={total} onChange={(e) => setTotal(e.target.value)} />
        </div>
        <div>
          <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Classes attended</label>
          <input type="number" min="0" placeholder="e.g. 32" value={attended} onChange={(e) => setAttended(e.target.value)} />
        </div>
      </div>
      {pct !== null && (
        <div className="result">
          <div>
            <div className="lbl">Attendance</div>
            <div className="big">{pct.toFixed(1)}%</div>
          </div>
          <div>
            <div className="lbl">More classes needed for 75%</div>
            <strong>{pct >= 75 ? "Already at 75%+" : need75}</strong>
          </div>
        </div>
      )}
    </div>
  );
}

export function QuizGradeCalculator() {
  const [correct, setCorrect] = useState("");
  const [totalQ, setTotalQ] = useState("");
  const c = parseFloat(correct), t = parseFloat(totalQ);
  const valid = !Number.isNaN(c) && !Number.isNaN(t) && t > 0 && c >= 0 && c <= t;
  const pct = valid ? (c / t) * 100 : null;
  const letter = pct === null ? "" : pct >= 85 ? "A" : pct >= 80 ? "A-" : pct >= 75 ? "B+" : pct >= 71 ? "B" : pct >= 68 ? "B-" : pct >= 64 ? "C+" : pct >= 61 ? "C" : pct >= 58 ? "C-" : pct >= 54 ? "D+" : pct >= 50 ? "D" : "F";
  return (
    <div className="card calc">
      <h2>Quiz Grade Calculator</h2>
      <p className="sub">Enter correct answers and total questions to get your percentage and grade (HEC scale).</p>
      <div className="grid-2">
        <div>
          <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Correct answers</label>
          <input type="number" min="0" placeholder="e.g. 17" value={correct} onChange={(e) => setCorrect(e.target.value)} />
        </div>
        <div>
          <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Total questions</label>
          <input type="number" min="0" placeholder="e.g. 20" value={totalQ} onChange={(e) => setTotalQ(e.target.value)} />
        </div>
      </div>
      {pct !== null && (
        <div className="result">
          <div>
            <div className="lbl">Score</div>
            <div className="big">{pct.toFixed(1)}%</div>
          </div>
          <div>
            <div className="lbl">Grade</div>
            <strong>{letter}</strong>
          </div>
        </div>
      )}
    </div>
  );
}
