# Pratik Sable · Portfolio

My personal website. It introduces my work as a software engineer across frontend and backend, and my move into Site Reliability Engineering.

![Screenshot of the portfolio](public/projects/portfolio.png)

## Features

- **3D globe:** continents drawn as dots, a marker on Bengaluru, and my tools orbiting as tokens
- **Sections:** About, Experience, Projects and Contact
- **Project showcase:** one project on screen at a time, so the page stays short as the list grows
- **Responsive layout:** works on desktop and mobile
- **Motion:** scroll effects where the browser supports them, reduced for people who prefer less motion

## Built with

- React and TypeScript
- Vite
- Three.js with React Three Fiber
- Plain CSS

## Run locally

You need Node.js 20.19 or newer (or 22.12 or newer).

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Checks types and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |

## Project structure

```text
src/
├── App.tsx              Page layout and sections
├── data.ts              All text: profile, skills, experience, projects
├── logos.ts             Tool logos
├── index.css            Styles and colours
└── components/
    ├── Scene.tsx        3D globe and orbiting tools
    ├── Projects.tsx     Project showcase
    ├── Contact.tsx      Contact links
    └── Typewriter.tsx   Typing headline
public/
├── projects/            Project screenshots
└── textures/            Water map used to draw the continents
```

## Updating the content

Edit `src/data.ts`. To add a project, copy a block in `projects`, put its screenshot in `public/projects/` and set `image`. Fill in `github` or `live` to show the matching button on the image.

## Colours

| Colour | Hex |
| --- | --- |
| Deep forest | `#253D2C` |
| Forest | `#2E6F40` |
| Leaf | `#68BA7F` |
| Mint | `#CFFFDC` |

## Credits

- Logos from [Simple Icons](https://simpleicons.org) and [Devicon](https://devicon.dev). All logos belong to their owners.
- Water map from the examples in [three-globe](https://github.com/vasturiano/three-globe).
