// Load tasks from LocalStorage on page load
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
showTasks();

function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();
  if (task === "") { alert("Please enter a task!"); return; }
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  input.value = "";
  showTasks();
}

function showTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    list.innerHTML += `<li class="list-group-item d-flex justify-content-between align-items-center">
      ${task}
      <button class="btn btn-danger btn-sm" onclick="deleteTask(${index})">Delete</button>
    </li>`;
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  showTasks();
}

function sayHi() {
  alert("Hi! Thank you for visiting my portfolio. Let's connect!");
}