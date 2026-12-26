# Bézier Polar Curve

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

An interactive mathematical visualization of Bézier curves and their first polar, created as a software engineering coursework project.

The curve is constructed using the **de Casteljau algorithm**, which recursively interpolates between control points.

## Interactive features

- Drag the four control points to shape the cubic Bézier curve.
- Change the parameters `t` and `t₁` using sliders.
- Toggle the coordinate grid, control polygon, tangent and first polar.
- Export the current visualization as a PNG or reset it to its original state.
- Read the mathematical explanation and user guide in the application.

## Getting started

Install a Node.js version compatible with Vite 7 and npm.

```bash
git clone https://github.com/VladiHack/BezierPolarCurve.git
cd BezierPolarCurve
npm install
npm run dev
```

Open the local address printed by Vite.

## Other commands

| Command | Purpose |
| --- | --- |
| `npm run build` | Type-check and create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## Source structure

- `src/App.tsx` — state and interactive controls
- `src/canvas/` — curve rendering
- `src/math/` — mathematical types and algorithms
- `src/components/` — mathematical description and UI content


---

[More projects by Vladimir Boychev](https://github.com/VladiHack)
