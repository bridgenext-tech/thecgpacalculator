# The CGPA Calculator — Free CGPA, GPA, WAM & Degree Classification Calculators

Open-source CGPA calculator built with Next.js 14 (App Router), by
Ahtasham Sifat. Live at
**https://thecgpacalculator.com** — free tools for students in Pakistan,
India, the UK and Australia. No sign-up, no fees, everything runs in the
browser.

## The live site

The live site has grown beyond this repository's toolset. It now covers four
markets, with calculators built on each university's own published grading
rules:

- **Pakistan** — [Pakistan universities CGPA calculator](https://thecgpacalculator.com/pak-universities-cgpa-calculator/),
  plus a [UAF calculator that fetches results by registration number](https://thecgpacalculator.com/uaf-cgpa-calculator/)
- **India** — [CGPA to percentage converters](https://thecgpacalculator.com/india/cgpa-to-percentage/)
  for VTU, Anna University, SPPU, AKTU, KTU, GTU, MAKAUT, JNTU and Mumbai University
- **United Kingdom** — [degree classification calculator](https://thecgpacalculator.com/uk/degree-classification-calculator/)
  (First, 2:1, 2:2, Third) with pages for 12 universities
- **Australia** — [WAM calculator](https://thecgpacalculator.com/australia/wam-calculator/)
  and GPA calculators for Monash and UQ

## What this repository does

- **CGPA calculator (by course)** — enter courses, credit hours and grades;
  CGPA is credit-hour weighted: CGPA = Total Grade Points ÷ Total Credit Hours
  (HEC 4.0 grade scale, see `lib/data.js`).
- **Semester GPA calculator** — average of semester GPAs, on the homepage.
- **University CGPA calculators** — university-specific pages for 250+
  Pakistani universities (`/pak-universities-cgpa-calculator/`).
- **UAF CGPA calculator** — by course, credits and grade
  (`/uaf-cgpa-calculator/`).
- **CGPA to Percentage** — convert CGPA to percentage and back on the 4.0 scale.
- **CGPA to GPA converter** — across the 4.0, 5.0, 7.0, 10.0, 12.0 and 20.0 scales.
- **Attendance calculator** — attendance percentage and classes needed for 75%.
- **Quiz grade calculator** — quiz scores to percentage and HEC grade.
- **Law School GPA calculator** — LSAC grade conversion scale.
- **UF GPA calculator** — University of Florida GPA by course and credits.
- **Guides** — how to calculate CGPA, how to increase CGPA, UF Canvas, and
  calculating CGPA worldwide (`/blog/`).

Percentage conversions are linear approximations on the 4.0 scale.

## Run it

```bash
npm install
npm run dev      # local development at http://localhost:3000
npm run build    # production build (static export into out/)
npm start        # production server
```

Deploy on any Node host or Vercel, or serve the static `out/` folder (for
example with GitHub Pages). Point the domain's DNS at the deployment; all
original URLs are preserved (trailing slash enabled):

- `/`
- `/pak-universities-cgpa-calculator/`
- `/uaf-cgpa-calculator/`
- `/cgpa-to-percentage/`
- `/cgpa-to-gpa-calculator/`
- `/attendance-percentage-calculator/`
- `/quiz-grade-calculator/`
- `/law-school-gpa-calculator/`
- `/uf-gpa-calculator/`
- `/uf-canvas/`
- `/blog/`
- `/about-us/`
- `/contact-us/`

## Tech

- Next.js 14 (App Router), React 18, static export (`output: "export"`)
- No database, no API keys — everything runs in the browser

## License

MIT — see [LICENSE](LICENSE).
