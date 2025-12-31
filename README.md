# Todo Application

A functional Todo application built with React and Vite. Manage your tasks with features like filtering, editing, and statistics tracking.

## Features

- ✅ Add, edit, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Filter todos (All, Active, Completed)
- ✅ Clear completed todos
- ✅ Statistics panel
- ✅ Dark/Light theme toggle
- ✅ Local storage persistence
- ✅ Responsive design

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
  ├── components/       # React components
  │   ├── TodoForm.jsx
  │   ├── TodoList.jsx
  │   ├── TodoItem.jsx
  │   ├── FilterBar.jsx
  │   └── StatsPanel.jsx
  ├── context/          # React Context for state
  │   └── TodoContext.jsx
  ├── App.jsx           # Main app component
  └── main.jsx          # Entry point
```

## Technologies

- React 18
- Vite
- CSS3
- LocalStorage API

## License

MIT
