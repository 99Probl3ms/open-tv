Frontend Refactor Plan
Refactor the existing Angular frontend to a modern React application using Tailwind CSS and shadcn/ui, while maintaining integration with the Tauri backend.

User Review Required
IMPORTANT

This refactor involves a complete rewrite of the frontend code. The existing Angular code in src/src_backup will be used as a reference but not directly reused.

Proposed Changes
Project Initialization
[NEW] 
src
Initialize a new Vite project with React and TypeScript.
Install dependencies: tailwindcss, postcss, autoprefixer, shadcn-ui.
Configure vite.config.ts with path aliases (@/*).
Configure tsconfig.json for path aliases.
Configure tailwind.config.js and src/index.css.
Initialize shadcn/ui.
Configuration Updates
[MODIFY] 
tauri.conf.json
Update build.frontendDist to ../src/dist (or standard Vite output).
Update build.devUrl to http://localhost:5173.
Component Migration
Re-implement the following components using React and shadcn/ui components (Dialog, Card, Button, Input, etc.):

Core
App.tsx: Main layout and routing.
Sidebar: Navigation (if applicable).
Home: Main dashboard/view.
Settings: Settings page.
Setup: Initial setup wizard.
Loading: Loading states.
Modals
ConfirmDeleteModal
DeleteGroupModal
EditChannelModal
EditGroupModal
EpgModal
ErrorModal
ImportModal
RestreamModal
WhatsNewModal
Features
ChannelTile: Component for displaying channel info.
DownloadManager: Manage downloads.
Services & State Management
Port memory.service.ts to a React Context or Zustand store.
Port download.service.ts and error.service.ts to utility functions or hooks.
Ensure Tauri API calls (invoke, emit, listen) are correctly typed and implemented.
Verification Plan
Automated Tests
Run npm run build to verify the build process.
Run npm run lint to check for code quality issues.
Manual Verification
Launch App: Run tauri dev and verify the application starts.
Navigation: Click through all routes (Home, Settings, Setup).
Functionality:
Test adding/editing/deleting channels and groups.
Test importing data.
Test settings persistence.
Verify Tauri integration (file system access, shell commands) works as expected.