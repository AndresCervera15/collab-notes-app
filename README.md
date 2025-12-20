# Notes App - MVP

Simple collaborative notes application built with React + TypeScript + Vite.

## Features

- ✅ Create, edit, and delete notes
- ✅ Basic text formatting (bold, italic)
- ✅ Auto-save (500ms debounce)
- ✅ LocalStorage persistence
- ✅ Responsive design
- ✅ Clean, minimal UI

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

The app will open at `http://localhost:3000`

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- LocalStorage

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── types/         # TypeScript types
├── utils/         # Utilities (storage, formatting)
├── App.tsx        # Main app component
└── main.tsx       # Entry point
```

## Usage

1. **Create a note**: Click "+ New Note" button
2. **Edit a note**: Click on any note card
3. **Delete a note**: Click the "×" button on a note card
4. **Format text**: Select text and click B (bold) or I (italic) buttons

Notes are automatically saved to localStorage every 500ms while typing.

## Build

```bash
npm run build
```

Production files will be in the `dist/` folder.
