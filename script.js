//  function addCard(listId) {
//   const cardText = prompt("Enter card title:");
//   if (!cardText) return;

//   const card = document.createElement("div");
//   card.className = "card";
//   card.draggable = true;
//   card.textContent = cardText;

//   card.addEventListener("dragstart", dragStart);
//   card.addEventListener("dragend", dragEnd);

//   document.getElementById(listId).appendChild(card);
// }

// // Drag & Drop Functions
// let draggedCard = null;

// function dragStart(e) {
//   draggedCard = this;
//   setTimeout(() => this.classList.add("dragging"), 0);
// }

// function dragEnd(e) {
//   this.classList.remove("dragging");
//   draggedCard = null;
// }

// const lists = document.querySelectorAll(".cards");
// lists.forEach((list) => {
//   list.addEventListener("dragover", (e) => {
//     e.preventDefault();
//   });

//   list.addEventListener("drop", (e) => {
//     if (draggedCard) {
//       list.appendChild(draggedCard);
//     }
//   });
// });
 const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filters = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const text = document.createElement("span");
    text.textContent = task.text;
    text.addEventListener("click", () => toggleTask(index));

    const buttons = document.createElement("div");

    const editBtn = document.createElement("button");
    editBtn.innerHTML = "✏️";
    editBtn.title = "Edit";
    editBtn.addEventListener("click", () => editTask(index));

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑️";
    deleteBtn.title = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(index));

    buttons.appendChild(editBtn);
    buttons.appendChild(deleteBtn);

    li.appendChild(text);
    li.appendChild(buttons);
    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return alert("Please enter a task!");

  tasks.push({ text, completed: false });
  taskInput.value = "";
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function editTask(index) {
  const newText = prompt("Edit task:", tasks[index].text);
  if (newText) {
    tasks[index].text = newText.trim();
    renderTasks();
  }
}

function deleteTask(index) {
  if (confirm("Delete this task?")) {
    tasks.splice(index, 1);
    renderTasks();
  }
}

filters.forEach(btn => {
  btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

renderTasks();
