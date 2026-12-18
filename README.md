# TaskFlow — To-Do Web App

A minimal, zero-dependency To-Do app built with vanilla HTML, CSS, and JavaScript. Tasks persist in the browser using `localStorage` with support for filtering, inline editing, and clearing completed items.

## Live Features

- **Add tasks** via the input box (`Enter` or **Add** button)
- **Complete tasks** with a checkbox toggle and strikethrough state
- **Inline edit** any task (`Enter` or click outside to save, `Esc` to cancel)
- **Filter views** for `All`, `Active`, and `Completed` tasks
- **Task counter** showing remaining active items
- **Clear Completed** button to remove finished tasks in one click
- **Persistent storage** via `localStorage` (`simple_todo_app_tasks_v1`)

## Project Files

| File | Responsibility |
| :--- | :--- |
| `index.html` | Semantic markup, form controls, filter bar, and task list container |
| `style.css` | Card layout, CSS variables, hover/completed states, and mobile breakpoints |
| `script.js` | State management, DOM rendering, inline editing, and `localStorage` sync |

## Team Contributions

### Developer 1 — Structure & Styling
- Built semantic layout in `index.html` (`#todo-form`, `.filters`, `#todo-list`)
- Designed responsive card UI with CSS custom properties in `style.css`
- Added completed task strikethrough, button hover states, and `@media` mobile rules

### Developer 2 — Core Functionality
- Implemented add, toggle complete, delete, and filter logic in `script.js`
- Added `localStorage` load/save helpers for persistence across refreshes
- Built safe DOM rendering using `textContent` and live remaining task counter

### Developer 3 — Inline Edit, QA & Release
- Added inline editing (`Enter` to save, `Esc` to cancel, blur handling)
- Implemented **Clear Completed** action and empty-state messages per filter
- Tested edge cases (empty inputs, refresh persistence, mobile view) and maintained documentation

## Run Locally

```bash
git clone [https://github.com/your-username/todo-app.git](https://github.com/your-username/todo-app.git)
cd todo-app