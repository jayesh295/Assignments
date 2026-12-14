let tasks = JSON.parse(localStorage.getItem("followUpTasks")) || [];

const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const filter = document.getElementById("filter");
const sort = document.getElementById("sort");

function saveTasks() {
    localStorage.setItem("followUpTasks", JSON.stringify(tasks));
}

function displayTasks() {

    taskList.innerHTML = "";

    let data = tasks;

    if (filter.value !== "All") {
        data = tasks.filter(task => task.priority === filter.value);
    }

    data.forEach(task => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>
                <button class="done-btn"></button>
                <button class="delete-btn">Delete</button>
            </td>
        `;

        row.children[0].textContent = task.title;
        row.children[1].textContent = task.dueDate;
        row.children[2].textContent = task.priority;
        row.children[3].textContent = task.assignedTo;
        row.children[4].textContent = task.relatedLead;
        row.children[5].textContent = task.done ? "Done" : "Pending";

        row.querySelector(".done-btn").textContent = task.done ? "Undo" : "Done";

        if (task.done) {
            row.classList.add("completed");
        }

        row.dataset.id = task.id;

        taskList.appendChild(row);
    });

    const pending = data.filter(task => !task.done).length;

    document.getElementById("count").textContent =
        `Total Tasks: ${data.length} | Pending: ${pending}`;
}

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const task = {
        id: Date.now(),
        title: document.getElementById("title").value.trim(),
        dueDate: document.getElementById("dueDate").value,
        priority: document.getElementById("priority").value,
        assignedTo: document.getElementById("assignedTo").value.trim(),
        relatedLead: document.getElementById("relatedLead").value.trim(),
        done: false
    };

    tasks.push(task);

    saveTasks();
    displayTasks();

    form.reset();
});

taskList.addEventListener("click", function (e) {

    const row = e.target.closest("tr");

    if (!row) return;

    const id = Number(row.dataset.id);

    if (e.target.classList.contains("delete-btn")) {
        tasks = tasks.filter(task => task.id !== id);
    }

    if (e.target.classList.contains("done-btn")) {
        const task = tasks.find(task => task.id === id);
        task.done = !task.done;
    }

    saveTasks();
    displayTasks();
});

sort.addEventListener("click", function () {

    tasks.sort((a, b) => a.dueDate.localeCompare(b.dueDate));

    saveTasks();
    displayTasks();
});

filter.addEventListener("change", function () {

    displayTasks();
});

displayTasks();
