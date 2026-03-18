/* Notification Permission */
if (Notification.permission !== "granted") {
  Notification.requestPermission();
}

/* Add Task */
function addTask() {
  const name = document.getElementById("taskInput").value;
  const desc = document.getElementById("taskDesc").value;
  const priority = document.getElementById("taskPriority").value;
  const date = document.getElementById("taskDate").value;

  const taskList = document.getElementById("taskList");

  if (name === "") {
    alert("Please enter task name");
    return;
  }

  /* Reminder */
  checkDueDate(date, name);

  const li = document.createElement("li");

  li.innerHTML = `
    <div>
      <strong>${name}</strong><br>
      ${desc}<br>
      Priority: ${priority}<br>
      Due Date: ${date}
    </div>
    <div>
      <button onclick="completeTask(this)">✔</button>
      <button onclick="deleteTask(this)">❌</button>
    </div>
  `;

  taskList.appendChild(li);

  updateProgress();

  /* Clear Inputs */
  document.getElementById("taskInput").value = "";
  document.getElementById("taskDesc").value = "";
  document.getElementById("taskDate").value = "";
}

/* Delete Task */
function deleteTask(btn) {
  btn.parentElement.parentElement.remove();
  updateProgress();
}

/* Complete Task */
function completeTask(btn) {
  const task = btn.parentElement.parentElement;
  task.style.textDecoration = "line-through";
  task.style.color = "gray";
  updateProgress();
}

/* Update Progress */
function updateProgress() {
  const tasks = document.querySelectorAll("#taskList li");
  const completed = document.querySelectorAll(
    "#taskList li[style*='line-through']"
  );

  const total = tasks.length;
  const done = completed.length;

  let percent = 0;
  if (total > 0) {
    percent = (done / total) * 100;
  }

  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("progressText").innerText =
    Math.round(percent) + "% Completed";
}

/* Due Date Reminder */
function checkDueDate(dueDateValue, taskName) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(dueDateValue);
  dueDate.setHours(0, 0, 0, 0);

  const diffDays = (dueDate - today) / (1000 * 60 * 60 * 24);

  if (diffDays === 1) {
    if (Notification.permission === "granted") {
      new Notification("Task Reminder", {
        body: taskName + " due tomorrow!",
      });
    } else {
      alert(taskName + " due tomorrow!");
    }
  }
}