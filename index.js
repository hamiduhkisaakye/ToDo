const addtaskbutton = document.getElementById("addTaskButton");
const taskinput = document.getElementById("taskInput");
const tasklist = document.getElementById("taskList");

let todoList = [];

// Load tasks from localStorage on page load
function loadTasks() {
  const saved = localStorage.getItem("todoList");
  if (saved) {
    todoList = JSON.parse(saved);
    updateUI();
  }
}

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("todoList", JSON.stringify(todoList));
}

loadTasks();

addtaskbutton.addEventListener("click", () => {
  const taskText = taskinput.value;
  if (taskText === "") {
    return;
  }

  todoList.push(taskText);
  taskinput.value = "";
  saveTasks();
  updateUI();
});

function updateUI() {
  tasklist.innerHTML = "";
  todoList.forEach((task, index) => {
    tasklist.innerHTML += `
        <div class="task">
            <p>${task}</p>
            <button class="deleteButton" onclick="editTask(${index})">
                <i class="fa fa-edit" style="font-size: 14px"></i>
            </button>
            <button class="deleteButton" onclick="deleteTask(${index})">
                <i class="fa fa-trash" style="font-size: 14px"></i>
            </button>
        </div>
    `;
  });
}

function deleteTask(index) {
  todoList.splice(index, 1);
  saveTasks();
  updateUI();
}

function editTask(index) {
    taskinput.value = todoList[index];
    todoList.splice(index, 1);
    saveTasks();
    updateUI();
}

const taskDiv = document.createElement("div");
taskDiv.className = "task";
