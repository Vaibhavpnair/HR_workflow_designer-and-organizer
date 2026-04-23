# HR Workflow Designer

## Project Overview

HR Workflow Designer is a production-style visual workflow builder for HR processes such as onboarding, approvals, task routing, and automated actions. Users drag nodes onto a canvas, configure each step with typed forms, and run sandbox simulations against a mock API layer.

Recent updates include persisted canvas state, readable connection labels, and explicit connection disconnect controls so workflows are easier to manage without losing progress.

## Tech Stack

- Vite
- React
- TypeScript
- ReactFlow
- Zustand
- react-hook-form
- Zod
- MSW (Mock Service Worker)
- Tailwind CSS

## How To Run

```bash
npm install
npx msw init public/ --save
npm run dev
```

The app runs locally in development mode with MSW enabled automatically. Open the local URL shown by Vite in your terminal.

## How To Package For Submission

If you need to upload the project to Google Forms or send it as a file attachment, create a zip archive of the project folder after excluding `node_modules` and other generated build artifacts.

Recommended steps:

```powershell
Set-Location "D:\college stuff\tredence_casestudy_project"
Compress-Archive -Path ".\hr-workflow-designer\*" -DestinationPath ".\hr-workflow-designer-submission.zip"
```

If you want a smaller upload, delete `node_modules` and `dist` before zipping, then keep `package-lock.json`, `public/`, `src/`, and the config files.

## Architecture Decisions

- Zustand was chosen for minimal boilerplate and direct selector subscriptions.
- MSW is used for network-layer mocking with no real backend required.
- react-hook-form + Zod provides type-safe dynamic forms with validation.
- ReactFlow custom nodes provide full control over appearance and behavior.
- Folder separation keeps canvas logic, node UI, form logic, and API layer independent.

## Current Scope

### Complete

- Drag-and-drop custom node palette
- Fully custom ReactFlow nodes and styling
- Zustand-managed graph state and node selection
- Persisted workflow state so refresh does not wipe progress
- Dynamic, validated configuration forms per node type
- Mock API endpoints for automations and simulation
- Client-side graph validation plus simulation timeline results
- Readable connection labels and explicit disconnect actions

### Next With More Time

- JSON workflow export/import
- Undo/redo history
- Automatic graph layout
- Node version history and audit trail
