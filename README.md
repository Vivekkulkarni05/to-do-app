# to-do-app# Simple To-Do App

A lightweight web application to add, complete, filter, and delete daily tasks.

## Features

- Add new tasks
- Mark tasks as completed or active
- Edit and delete tasks
- Filter by All, Active, and Completed
- Save tasks in browser Local Storage

## Tech Stack

- **HTML5 / CSS3** – Structure and styling
- **JavaScript** – App logic and Local Storage
- **Git & GitHub** – Version control and collaboration

## Developer Task Breakdown

### Developer 1 – UI & Layout (`index.html`, `style.css`)
1. Create the HTML layout (header, task input form, filter buttons, task list container).
2. Style the app with CSS for a clean, centered card layout.
3. Add visual states for completed tasks (strikethrough, muted text) and hover effects.
4. Ensure the layout is responsive on mobile and desktop screens.

### Developer 2 – Core App Logic (`script.js`)
1. Implement adding new tasks via button click or pressing `Enter`.
2. Implement marking tasks as complete/incomplete and deleting tasks.
3. Add task filtering (`All`, `Active`, `Completed`).
4. Sync task changes with `localStorage` so data persists after a page refresh.

### Developer 3 – Testing, Polish & Docs (`README.md`, QA)
1. Test all user flows (empty input validation, long task text, rapid toggles, refresh persistence).
2. Add inline editing for existing tasks and a "Clear Completed" button.
3. Review pull requests, resolve merge conflicts, and ensure consistent code formatting.
4. Maintain `README.md` and deploy the final build (e.g., GitHub Pages or Vercel).

## Getting Started

1. Clone the repository:
   ```bash
   git clone [https://github.com/your-username/simple-todo-app.git](https://github.com/your-username/simple-todo-app.git)