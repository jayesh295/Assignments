import { tasks } from './data.js';
import {
    toDateString,
    getOverdueTasks,
    getTasksDueToday,
    hasOverdueTasks,
    findTaskById,
    filterByPriority,
    searchTasks,
    sortByDueDate,
    sortByPriorityThenDueDate,
    groupByAssignee,
    countByPriority,
    getCompletionSummary
} from './utils.js';

const today = toDateString();

const titlesOf = (list) =>
    list.map(({ title, dueDate, priority }) => `${title} | ${dueDate} | ${priority}`);

const grouped = groupByAssignee(tasks);
const groupedTitles = {};
for (const name in grouped) {
    groupedTitles[name] = grouped[name].map(({ title }) => title);
}

const taskAsJson = JSON.stringify(findTaskById(tasks, 1));

const demos = [
    {
        call: 'getOverdueTasks(tasks)',
        about: 'Pending tasks whose due date has already passed',
        result: titlesOf(getOverdueTasks(tasks, today))
    },
    {
        call: 'getTasksDueToday(tasks)',
        about: 'Pending tasks that are due today',
        result: titlesOf(getTasksDueToday(tasks, today))
    },
    {
        call: 'hasOverdueTasks(tasks)',
        about: 'Is at least one task overdue? (uses some)',
        result: hasOverdueTasks(tasks, today)
    },
    {
        call: 'findTaskById(tasks, 4)',
        about: 'One task by its id, or undefined if it does not exist',
        result: findTaskById(tasks, 4)
    },
    {
        call: "filterByPriority(tasks, 'high')",
        about: 'Only the high priority tasks',
        result: titlesOf(filterByPriority(tasks, 'high'))
    },
    {
        call: "filterByPriority(tasks, 'medium', 'low')",
        about: 'Rest parameter: pass as many priorities as you need',
        result: titlesOf(filterByPriority(tasks, 'medium', 'low'))
    },
    {
        call: "searchTasks(tasks, 'nova')",
        about: 'Case-insensitive search in the title and the related lead',
        result: titlesOf(searchTasks(tasks, 'nova'))
    },
    {
        call: "sortByDueDate(tasks, 'asc')",
        about: 'Earliest due date first. The original array is not changed',
        result: titlesOf(sortByDueDate(tasks, 'asc'))
    },
    {
        call: 'sortByPriorityThenDueDate(tasks)',
        about: 'High, then medium, then low. Same priority: earliest due date first',
        result: titlesOf(sortByPriorityThenDueDate(tasks))
    },
    {
        call: 'groupByAssignee(tasks)',
        about: 'Task titles grouped under each person (uses reduce)',
        result: groupedTitles
    },
    {
        call: 'countByPriority(tasks)',
        about: 'How many tasks there are for each priority',
        result: countByPriority(tasks)
    },
    {
        call: 'getCompletionSummary(tasks)',
        about: 'Total, done, pending and percent complete',
        result: getCompletionSummary(tasks)
    },
    {
        call: 'JSON.stringify(task) → JSON.parse(text)',
        about: 'An object turned into JSON text, then back into an object',
        result: { text: taskAsJson, backToObject: JSON.parse(taskAsJson) }
    }
];

const columns = ['Id', 'Title', 'Due date', 'Priority', 'Assigned to', 'Related lead', 'Done'];
const tableBody = document.querySelector('#taskTable');

tasks.forEach(({ id, title, dueDate, priority, assignedTo, relatedLead, done }) => {
    const row = document.createElement('tr');
    const values = [id, title, dueDate, priority, assignedTo, relatedLead, done ? 'Yes' : 'No'];

    values.forEach((value, index) => {
        const cell = document.createElement('td');
        cell.dataset.label = columns[index];
        cell.textContent = value;
        row.append(cell);
    });

    tableBody.append(row);
});

document.querySelector('#today').textContent = today;
document.querySelector('#taskCount').textContent = tasks.length;

const resultsGrid = document.querySelector('#results');

demos.forEach(({ call, about, result }) => {
    const card = document.createElement('article');
    card.className = 'card result-card';

    const heading = document.createElement('h2');
    heading.textContent = call;

    const description = document.createElement('p');
    description.textContent = about;

    const output = document.createElement('pre');
    output.textContent = JSON.stringify(result, null, 2);

    card.append(heading, description, output);
    resultsGrid.append(card);

    console.log(call, result);
});
