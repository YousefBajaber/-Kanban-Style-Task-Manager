const tasks = [];
let currentEditId = null;

const taskCounter = document.getElementById("taskCounter");
const taskModal = document.getElementById("taskModal");
const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskPriority = document.getElementById("taskPriority");
const taskDueDate = document.getElementById("taskDueDate");
const saveTaskBtn = document.getElementById("saveTaskBtn");
const cancelTaskBtn = document.getElementById("cancelTaskBtn");

function updateTaskCounter() {
  taskCounter.textContent = tasks.length + " Tasks";
}

function createTaskCard(taskObj) {
  const li = document.createElement("li");
  li.setAttribute("data-id", taskObj.id);
  li.classList.add("task-card");

  const title = document.createElement("h3");
  title.textContent = taskObj.title;

  const description = document.createElement("p");
  description.textContent = taskObj.description;

  const priorityBadge = document.createElement("span");
  priorityBadge.textContent = taskObj.priority;
  priorityBadge.classList.add("priority-badge");
  priorityBadge.classList.add(taskObj.priority.toLowerCase());

  const dueDate = document.createElement("p");
  dueDate.textContent = "Due: " + taskObj.dueDate;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");
  editBtn.addEventListener("click", function () {
    editTask(taskObj.id);
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", function () {
    deleteTask(taskObj.id);
  });

  li.appendChild(title);
  li.appendChild(description);
  li.appendChild(priorityBadge);
  li.appendChild(dueDate);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  return li;
}

function addTask(columnId, taskObj) {
  tasks.push(taskObj);

  const columnList = document.getElementById(columnId + "List");
  const card = createTaskCard(taskObj);
  columnList.appendChild(card);

  updateTaskCounter();
}

function deleteTask(taskId) {
  const taskIndex = tasks.findIndex(function (task) {
    return task.id === taskId;
  });

  if (taskIndex === -1) {
    return;
  }

  const taskCard = document.querySelector('[data-id="' + taskId + '"]');

  if (taskCard) {
    taskCard.classList.add("fade-out");

    taskCard.addEventListener("animationend", function () {
      taskCard.remove();
    });
  }

  tasks.splice(taskIndex, 1);
  updateTaskCounter();
}

function editTask(taskId) {
  const task = tasks.find(function (item) {
    return item.id === taskId;
  });

  if (!task) {
    return;
  }

  currentEditId = taskId;

  taskTitle.value = task.title;
  taskDescription.value = task.description;
  taskPriority.value = task.priority;
  taskDueDate.value = task.dueDate;

  taskModal.hidden = false;
}

function updateTask(taskId, updatedData) {
  const task = tasks.find(function (item) {
    return item.id === taskId;
  });

  if (!task) {
    return;
  }

  task.title = updatedData.title;
  task.description = updatedData.description;
  task.priority = updatedData.priority;
  task.dueDate = updatedData.dueDate;

  const oldCard = document.querySelector('[data-id="' + taskId + '"]');

  if (!oldCard) {
    return;
  }

  const parentList = oldCard.parentElement;
  const newCard = createTaskCard(task);

  parentList.replaceChild(newCard, oldCard);
}

saveTaskBtn.addEventListener("click", function () {
  if (currentEditId === null) {
    return;
  }

  const updatedData = {
    title: taskTitle.value,
    description: taskDescription.value,
    priority: taskPriority.value,
    dueDate: taskDueDate.value
  };

  updateTask(currentEditId, updatedData);

  taskModal.hidden = true;
  currentEditId = null;
});

cancelTaskBtn.addEventListener("click", function () {
  taskModal.hidden = true;
  currentEditId = null;
});


addTask("todo", {
  id: 1,
  title: "Test Task",
  description: "This is a test",
  priority: "High",
  dueDate: "2026-04-20"
});