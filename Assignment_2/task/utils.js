export const PRIORITY_ORDER = { high: 1, medium: 2, low: 3 };

export const toDateString = (date = new Date()) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
};

export const getOverdueTasks = (tasks, today = toDateString()) =>
    tasks.filter(({ dueDate, done }) => !done && dueDate < today);

export const getTasksDueToday = (tasks, today = toDateString()) =>
    tasks.filter(({ dueDate, done }) => !done && dueDate === today);

export const hasOverdueTasks = (tasks, today = toDateString()) =>
    tasks.some(({ dueDate, done }) => !done && dueDate < today);

export const findTaskById = (tasks, id) =>
    tasks.find((task) => task.id === id);

export const filterByPriority = (tasks, ...priorities) => {
    if (priorities.length === 0) return [...tasks];
    return tasks.filter(({ priority }) => priorities.includes(priority));
};

export const searchTasks = (tasks, text) => {
    const query = text.trim().toLowerCase();
    if (query === '') return [...tasks];
    return tasks.filter(({ title, relatedLead }) =>
        `${title} ${relatedLead}`.toLowerCase().includes(query)
    );
};

export const sortByDueDate = (tasks, direction = 'asc') =>
    [...tasks].sort((a, b) =>
        direction === 'asc'
            ? a.dueDate.localeCompare(b.dueDate)
            : b.dueDate.localeCompare(a.dueDate)
    );

export const sortByPriorityThenDueDate = (tasks) =>
    [...tasks].sort((a, b) => {
        const byPriority = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
        if (byPriority !== 0) return byPriority;
        return a.dueDate.localeCompare(b.dueDate);
    });

export const groupByAssignee = (tasks) =>
    tasks.reduce((groups, task) => {
        const { assignedTo } = task;
        if (!groups[assignedTo]) groups[assignedTo] = [];
        groups[assignedTo].push(task);
        return groups;
    }, {});

export const countByPriority = (tasks) =>
    tasks.reduce((counts, { priority }) => {
        counts[priority] = counts[priority] + 1;
        return counts;
    }, { high: 0, medium: 0, low: 0 });

export const getCompletionSummary = (tasks) => {
    const total = tasks.length;
    const done = tasks.filter((task) => task.done).length;
    return {
        total,
        done,
        pending: total - done,
        percent: total === 0 ? 0 : Math.round((done / total) * 100)
    };
};
