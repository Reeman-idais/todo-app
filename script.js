const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const themeToggle = document.getElementById('themeToggle');

// Initialize theme from localStorage
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

// Theme toggle event listener
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

// Add todo when button is clicked
addBtn.addEventListener('click', addTodo);

// Add todo when Enter key is pressed
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

function addTodo() {
    const todoText = todoInput.value.trim();

    if (todoText === '') {
        alert('Please enter a todo!');
        return;
    }

    // Create new todo item
    const listItem = document.createElement('li');
    listItem.className = 'todo-item';

    // Create todo text span
    const textSpan = document.createElement('span');
    textSpan.className = 'todo-text';
    textSpan.textContent = todoText;

    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        listItem.remove();
        updateEmptyMessage();
    });

    // Append elements
    listItem.appendChild(textSpan);
    listItem.appendChild(deleteBtn);
    todoList.appendChild(listItem);

    // Clear input field
    todoInput.value = '';
    todoInput.focus();

    updateEmptyMessage();
}

function updateEmptyMessage() {
    if (todoList.children.length === 0) {
        const emptyMsg = document.createElement('li');
        emptyMsg.className = 'empty-message';
        emptyMsg.textContent = 'No todos yet. Add one to get started!';
        todoList.appendChild(emptyMsg);
    } else {
        const emptyMsg = todoList.querySelector('.empty-message');
        if (emptyMsg) {
            emptyMsg.remove();
        }
    }
}

// Show empty message on page load
updateEmptyMessage();
