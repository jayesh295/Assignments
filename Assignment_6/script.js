const search = document.getElementById('search');
const statusFilter = document.getElementById('status');
const message = document.getElementById('message');
const container = document.getElementById('todos');
let todos = [];

function showTodos() {
    const list = todos.filter(todo => {
        const titleMatch = todo.title.toLowerCase().includes(search.value.toLowerCase());
        const statusMatch = statusFilter.value === 'All'
            || (statusFilter.value === 'Completed' && todo.completed)
            || (statusFilter.value === 'Pending' && !todo.completed);
        return titleMatch && statusMatch;
    });
    container.innerHTML = '';
    list.forEach(todo => {
        const card = document.createElement('article');
        card.className = todo.completed ? 'todo done' : 'todo';
        const title = document.createElement('h2');
        title.textContent = todo.title;
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = todo.completed ? 'Completed' : 'Pending';
        const user = document.createElement('p');
        user.textContent = 'User ' + todo.userId;
        card.append(title, badge, user);
        container.appendChild(card);
    });
    message.textContent = list.length ? 'Showing ' + list.length + ' of ' + todos.length + ' todos' : 'No todos found';
}

async function loadTodos() {
    message.textContent = 'Loading...';
    search.disabled = true;
    statusFilter.disabled = true;
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        if (!response.ok) throw new Error('Request failed');
        todos = await response.json();
        search.disabled = false;
        statusFilter.disabled = false;
        showTodos();
    } catch (error) {
        message.textContent = 'Could not load todos. Please check your internet and reload.';
    }
}
search.addEventListener('input', showTodos);
statusFilter.addEventListener('change', showTodos);
loadTodos();
