const input = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("empty");
let tasks = [];
function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    tasks = JSON.parse(saved);
  }
  render();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text });
  saveTasks();
  input.value = "";
  input.focus();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

function render() {
  taskList.innerHTML = "";
  if (tasks.length === 0) {
    emptyState.classList.add("show");
  } else {
    emptyState.classList.remove("show");
    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = "task";
      li.innerHTML = `
        <span class="name">${task.text}</span>
        <button class="del" onclick="deleteTask(${task.id})">×</button>
      `;
      taskList.appendChild(li);
    });
  }
}

input.addEventListener("keypress", (e) => e.key === "Enter" && addTask());
loadTasks();
