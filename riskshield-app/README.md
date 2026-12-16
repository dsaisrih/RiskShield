# RiskShield

RiskShield is a facility-intelligence dashboard concept for viewing industrial assets, hazard levels, alerts, and risk indicators in one command-center interface. The current project is a client-side demonstration built with React and TypeScript.

> **Prototype status:** The dashboard uses sample data defined in the frontend. It does not currently connect to facility sensors, external services, a database, or a backend. Values such as alert counts, operating status, and the risk trend are illustrative and should not be used for operational decisions.

## What the dashboard does

- **Facility overview:** Presents key indicators for active hazards, monitored assets, onsite personnel, and estimated annual exposure.
- **Spatial facility map:** Displays five sample assets on a schematic plant floor. Select a marker to show that asset's identifier, location, reading, and risk state.
- **Hazard filtering:** Filter map markers to show all assets, critical hazards, warnings, or normal assets.
- **Asset mitigation interaction:** Toggle mitigation for the selected asset. The selected asset's button state is kept in React memory for the current page session.
- **Alerts panel:** Shows a small, static list of sample events and provides navigation to the Alerts placeholder view.
- **Risk trend panel:** Shows an illustrative seven-day risk chart.
- **Report export:** Downloads the sample asset list as `riskshield-facility-report.csv`.
- **Workspace navigation:** Overview and Facility map display the dashboard. Assets, Alerts, and Controls currently show informational placeholder views.

## Tech stack and tools

| Tool | Purpose |
| --- | --- |
| [React](https://react.dev/) 19 | Component rendering and interactive UI state |
| [TypeScript](https://www.typescriptlang.org/) 7 | Static typing for the application |
| [Vite](https://vite.dev/) 8 | Local development server and production bundler |
| [Lucide React](https://lucide.dev/) | Interface icons |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter) | JavaScript and TypeScript linting |
| CSS | Custom dashboard layout, styling, and responsive presentation |

The project uses npm and includes a `package-lock.json` for reproducible dependency installation. It does not currently include a UI component framework, charting library, test runner, backend, or database.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0` (required by the installed Vite 8 release)
- npm

## Getting started

From the `riskshield-app` directory, install dependencies and start the development server:

```sh
npm ci
npm run dev
```

Vite prints a local URL in the terminal (typically `http://localhost:5173`). Open it in a browser. Changes to source files are served with Vite's hot module replacement.

If you do not need a clean lockfile-based install, `npm install` can be used instead of `npm ci`.

## Available commands

Run these from `riskshield-app`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check the project, then create the production build in `dist/` |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Serve the built `dist/` output locally for a production-style preview |

There is no automated test command configured at this time.

## How the application works

1. `index.html` provides the page shell and the `#root` element.
2. `src/main.tsx` imports the global stylesheet and mounts the React application inside `StrictMode`.
3. `src/App.tsx` renders the dashboard. Sample assets and alerts are defined in this file, and React state tracks the selected navigation item, selected asset, hazard filter, and mitigated asset IDs.
4. `src/App.css` contains the dashboard-specific layout and component styles; `src/index.css` defines global styles and browser defaults.
5. The Export report action creates a CSV from the in-memory sample asset list in the browser and triggers a download. No server request is made.

Because the data and interactions are currently frontend-only, refreshing the page resets selections and mitigation state. The dashboard's summary values and alert list are mock values; only limited UI state such as the mitigation button and exposure change is derived from interactions.

## Project structure

```text
riskshield-app/
├── index.html              # HTML entry point
├── public/                 # Static public assets, including icons
├── src/
│   ├── assets/              # Imported source assets
│   ├── App.tsx              # Dashboard UI, sample data, and interactions
│   ├── App.css              # Dashboard styles
│   ├── index.css            # Global styles
│   └── main.tsx             # React application entry point
├── package.json             # Dependencies and npm scripts
├── package-lock.json        # Locked npm dependency versions
├── tsconfig*.json            # TypeScript configuration
├── vite.config.ts            # Vite configuration
└── .oxlintrc.json            # Oxlint configuration
```

## Production build

Create and locally preview a production build:

```sh
npm run build
npm run preview
```

The generated static site is written to `dist/`. Deploy that directory to a static web host. Configure the host to serve `index.html` for the application route if deploying under non-root paths; update Vite's `base` setting in `vite.config.ts` if the app is hosted from a subdirectory.

## Development notes

- Add or update the sample asset records in `src/App.tsx` to change the markers and exported CSV rows.
- The displayed asset marker positions are percentage coordinates relative to the schematic floor map.
- Integrating real facility data will require a backend or a deliberately configured client integration, along with suitable authentication, validation, and operational safety controls. The current prototype has none of these.
