const PRIORITY_ORDER = { high: 1, medium: 2, low: 3 };

export function today() {
    const date = new Date();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
}

export function getOverdue(tasks, date = today()) {
    return tasks.filter(task => !task.done && task.dueDate < date);
}

export function groupByAssignee(tasks) {
    const result = {};
    tasks.forEach(task => {
        if (!result[task.assignedTo]) result[task.assignedTo] = [];
        result[task.assignedTo].push(task);
    });
    return result;
}

export function sortByPriorityThenDueDate(tasks) {
    return [...tasks].sort((a, b) =>
        PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || a.dueDate.localeCompare(b.dueDate)
    );
}

export function countByPriority(tasks) {
    return tasks.reduce((counts, task) => {
        counts[task.priority] = (counts[task.priority] || 0) + 1;
        return counts;
    }, {});
}

export function findById(tasks, id) {
    return tasks.find(task => task.id === id);
}

export function filterByPriority(tasks, priority) {
    return tasks.filter(task => task.priority === priority);
}

export function getPending(tasks) {
    return tasks.filter(task => !task.done);
}

export function searchByTitle(tasks, text) {
    return tasks.filter(task => task.title.toLowerCase().includes(text.toLowerCase()));
}

export function uniqueAssignees(tasks) {
    return [...new Set(tasks.map(task => task.assignedTo))];
}

export function hasOverdue(tasks, date = today()) {
    return tasks.some(task => !task.done && task.dueDate < date);
}
