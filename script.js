const STORAGE_KEY = "simple_todo_app_tasks_v1";

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");
const clearCompletedBtn = document.getElementById("clear-completed-btn");
const filterButtons = document.querySelectorAll(".filter-btn");

let todos = loadTodos();
let activeFilter = "all";

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function getFilteredTodos() {
  if (activeFilter === "active") {
    return todos.filter((todo) => !todo.completed);
  }
  if (activeFilter === "completed") {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}

function updateTaskCount() {
  const remaining = todos.filter((todo) => !todo.completed).length;
  taskCount.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
}

function createTodoElement(todo) {
  const li = document.createElement("li");
  li.className = `todo-item${todo.completed ? " completed" : ""}`;
  li.dataset.id = todo.id;

  const leftDiv = document.createElement("div");
  leftDiv.className = "todo-left";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "todo-checkbox";
  checkbox.checked = todo.completed;
  checkbox.setAttribute("aria-label", `Mark "${todo.text}" as completed`);
  checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;
    saveTodos();
    render();
  });

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = todo.text;

  leftDiv.append(checkbox, span);

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "todo-actions";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "edit-btn";
  editBtn.textContent = "Edit";
  editBtn.setAttribute("aria-label", `Edit "${todo.text}"`);
  editBtn.addEventListener("click", () => startInlineEdit(li, todo, span));

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";
  deleteBtn.setAttribute("aria-label", `Delete "${todo.text}"`);
  deleteBtn.addEventListener("click", () => {
    todos = todos.filter((item) => item.id !== todo.id);
    saveTodos();
    render();
  });

  actionsDiv.append(editBtn, deleteBtn);
  li.append(leftDiv, actionsDiv);

  return li;
}

function startInlineEdit(li, todo, textSpan) {
  if (li.querySelector(".edit-input")) return;

  const input = document.createElement("input");
  input.type = "text";
  input.className = "edit-input";
  input.value = todo.text;
  input.setAttribute("aria-label", "Edit task text");
  input.style.flex = "1";
  input.style.padding = "0.25rem 0.45rem";
  input.style.fontSize = "0.95rem";
  input.style.border = "1px solid #2563eb";
  input.style.borderRadius = "6px";

  let finished = false;
  const finishEdit = (shouldSave) => {
    if (finished) return;
    finished = true;

    const trimmed = input.value.trim();
    if (shouldSave && trimmed) {
      todo.text = trimmed;
      saveTodos();
    }
    render();
  };

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      finishEdit(true);
    } else if (event.key === "Escape") {
      event.preventDefault();
      finishEdit(false);
    }
  });

  input.addEventListener("blur", () => finishEdit(true));

  textSpan.replaceWith(input);
  input.focus();
  input.select();
}

function render() {
  todoList.innerHTML = "";
  const visibleTodos = getFilteredTodos();

  if (visibleTodos.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent =
      activeFilter === "all"
        ? "No tasks yet. Add one above."
        : `No ${activeFilter} tasks.`;
    todoList.appendChild(emptyLi);
  } else {
    visibleTodos.forEach((todo) => {
      todoList.appendChild(createTodoElement(todo));
    });
  }

  updateTaskCount();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;

  const newTodo = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    text,
    completed: false,
  };

  todos.unshift(newTodo);
  saveTodos();
  todoInput.value = "";
  todoInput.focus();
  render();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    render();
  });
});

clearCompletedBtn.addEventListener("click", () => {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  render();
});

render();