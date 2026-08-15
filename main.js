
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearCompleted = document.getElementById("clearCompleted");
const themeBtn = document.getElementById("themeBtn");

const filters = document.querySelectorAll(".filter");

let tasks = [];
let currentFilter = "all";



// Load Tasks

function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        try {
            tasks = JSON.parse(savedTasks);
        } catch (error) {
            tasks = [];
            console.error("Error loading tasks:", error);
        }
    }
}



// Save Tasks


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}



// Add Task


function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("لطفاً یک کار وارد کنید");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    taskInput.focus();

    renderTasks();
}



// Render Tasks


function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    // All
    if (currentFilter === "all") {
        filteredTasks = tasks;
    }

    // Active
    else if (currentFilter === "active") {
        filteredTasks = tasks.filter(function (task) {
            return !task.completed;
        });
    }

    // Completed
    else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(function (task) {
            return task.completed;
        });
    }


    filteredTasks.forEach(function (task) {

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }


        // Task content
        const taskContent = document.createElement("div");

        taskContent.className = "task-content";


        // Checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;


        // Task text
        const span = document.createElement("span");

        span.textContent = task.text;


        // Actions
        const actions = document.createElement("div");

        actions.className = "actions";


        // Edit button
        const editBtn = document.createElement("button");

        editBtn.className = "edit-btn";

        editBtn.textContent = "ویرایش";


        // Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete-btn";

        deleteBtn.textContent = "حذف";


        // Build HTML
        taskContent.appendChild(checkbox);
        taskContent.appendChild(span);

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(taskContent);
        li.appendChild(actions);

        taskList.appendChild(li);


        
        // Complete Task
        

        checkbox.addEventListener("change", function () {

            task.completed = checkbox.checked;

            saveTasks();

            renderTasks();

        });


        
        // Delete Task
        

        deleteBtn.addEventListener("click", function () {

            tasks = tasks.filter(function (item) {
                return item.id !== task.id;
            });

            saveTasks();

            renderTasks();

        });


        
        // Edit Task
        

editBtn.addEventListener("click", function () {

            const newText = prompt(
                "متن جدید کار را وارد کنید:",
                task.text
            );

            if (newText === null) {
                return;
            }

            const cleanText = newText.trim();

            if (cleanText === "") {
                alert("متن کار نمی‌تواند خالی باشد");
                return;
            }

            task.text = cleanText;

            saveTasks();

            renderTasks();

        });

    });


    updateTaskCount();
}



// Task Counter


function updateTaskCount() {

    const activeTasks = tasks.filter(function (task) {
        return !task.completed;
    });

    const count = activeTasks.length;

    taskCount.textContent =
        count + " کار باقی مانده";
}



// Add Button


addBtn.addEventListener("click", function () {
    addTask();
});



// Enter Key


taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});



// Filters


filters.forEach(function (filter) {

    filter.addEventListener("click", function () {

        // Remove active from all buttons
        filters.forEach(function (button) {
            button.classList.remove("active");
        });

        // Add active to clicked button
        filter.classList.add("active");

        // Get filter type
        currentFilter = filter.dataset.filter;

        // Render
        renderTasks();

    });

});



// Clear Completed


clearCompleted.addEventListener("click", function () {

    tasks = tasks.filter(function (task) {
        return !task.completed;
    });

    saveTasks();

    renderTasks();

});



// Dark Mode


themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    const isDark =
        document.body.classList.contains("dark");

    if (isDark) {
        themeBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }

});



// Load Theme


function loadTheme() {

    const savedTheme =
        localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        themeBtn.textContent = "☀️";

    } else {

        document.body.classList.remove("dark");

        themeBtn.textContent = "🌙";

    }

}



// Start App


loadTasks();

loadTheme();

renderTasks();