import { tasks } from './data.js';
import * as utils from './utils.js';

const results = {
    today: utils.today(),
    getOverdue: utils.getOverdue(tasks),
    groupByAssignee: utils.groupByAssignee(tasks),
    sortByPriorityThenDueDate: utils.sortByPriorityThenDueDate(tasks),
    countByPriority: utils.countByPriority(tasks),
    findById: utils.findById(tasks, 3),
    filterByPriority: utils.filterByPriority(tasks, 'high'),
    getPending: utils.getPending(tasks),
    searchByTitle: utils.searchByTitle(tasks, 'send'),
    uniqueAssignees: utils.uniqueAssignees(tasks),
    hasOverdue: utils.hasOverdue(tasks)
};

console.log(results);
document.getElementById('output').textContent = JSON.stringify(results, null, 2);
