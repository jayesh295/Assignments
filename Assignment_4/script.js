const form = document.getElementById("taskForm");

const title = document.getElementById("title");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");
const notes = document.getElementById("notes");

const titleError = document.getElementById("titleError");
const dueDateError = document.getElementById("dueDateError");
const priorityError = document.getElementById("priorityError");
const notesError = document.getElementById("notesError");
const notesCount = document.getElementById("notesCount");
const success = document.getElementById("success");

function today() {
    const date = new Date();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

dueDate.min = today();

function validateTitle() {

    if (title.value.trim() === "") {
        titleError.textContent = "Task title is required";
        return false;
    }

    titleError.textContent = "";
    return true;
}

function validateDueDate() {

    if (dueDate.value === "") {
        dueDateError.textContent = "Due date is required";
        return false;
    }

    if (dueDate.value < today()) {
        dueDateError.textContent = "Due date cannot be in the past";
        return false;
    }

    dueDateError.textContent = "";
    return true;
}

function validatePriority() {

    if (priority.value === "") {
        priorityError.textContent = "Please select a priority";
        return false;
    }

    priorityError.textContent = "";
    return true;
}

function validateNotes() {

    const length = notes.value.length;

    notesCount.textContent = `${length} / 500`;
    notesCount.classList.toggle("over", length > 500);

    if (length > 500) {
        notesError.textContent = "Notes cannot be more than 500 characters";
        return false;
    }

    notesError.textContent = "";
    return true;
}

title.addEventListener("input", validateTitle);
dueDate.addEventListener("change", validateDueDate);
priority.addEventListener("change", validatePriority);
notes.addEventListener("input", validateNotes);

title.addEventListener("blur", validateTitle);
dueDate.addEventListener("blur", validateDueDate);
priority.addEventListener("blur", validatePriority);
notes.addEventListener("blur", validateNotes);

form.addEventListener("submit", function (e) {

    e.preventDefault();

    success.textContent = "";

    const t = validateTitle();
    const d = validateDueDate();
    const p = validatePriority();
    const n = validateNotes();

    if (t && d && p && n) {
        success.textContent = "Task created successfully";
        form.reset();
        notesCount.textContent = "0 / 500";
    }

});
