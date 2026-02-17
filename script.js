let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <div class="task-info">
                <strong>${task.text}</strong>
                <div class="task-date">${task.date || ""}</div>
            </div>
            <div class="actions">
                <button class="complete" onclick="toggleComplete(${index})">✔</button>
                <button class="edit" onclick="editTask(${index})">✎</button>
                <button onclick="deleteTask(${index})">✖</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function addTask() {
    const text = document.getElementById("taskInput").value.trim();
    const date = document.getElementById("taskDateTime").value;

    if (!text) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({ text, date, completed: false });
    saveTasks();
    renderTasks();

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDateTime").value = "";
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Edit your task:", tasks[index].text);
    if (newText !== null) {
        tasks[index].text = newText.trim();
        saveTasks();
        renderTasks();
    }
}

renderTasks();
