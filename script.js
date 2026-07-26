const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Display Tasks
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");
        li.className = task.completed ? "task completed" : "task";

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>

            <div class="actions">
                <button class="edit" onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete" onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add Task
addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if(text === ""){
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text:text,
        completed:false
    });

    taskInput.value="";
    renderTasks();

});

// Enter Key
taskInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){
        addBtn.click();
    }

});

// Toggle Complete
function toggleTask(index){

    tasks[index].completed = !tasks[index].completed;

    renderTasks();

}

// Delete Task
function deleteTask(index){

    if(confirm("Delete this task?")){

        tasks.splice(index,1);

        renderTasks();

    }

}

// Edit Task
function editTask(index){

    const updated = prompt("Edit Task",tasks[index].text);

    if(updated!==null && updated.trim()!==""){

        tasks[index].text = updated.trim();

        renderTasks();

    }

}

// Filter
filterBtns.forEach(btn=>{

    btn.addEventListener("click",()=>{

        filterBtns.forEach(b=>b.classList.remove("active"));

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();

    });

});

// Load Existing Tasks
renderTasks();
