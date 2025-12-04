// script.js - Enhanced with Local Storage Persistence

// Wait for the DOM to be fully loaded before executing JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Select DOM elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Load tasks from Local Storage when the page loads
    loadTasks();

    // Function to load tasks from Local Storage
    function loadTasks() {
        // Retrieve tasks from Local Storage
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        
        // Clear existing tasks in the DOM (if any)
        taskList.innerHTML = '';
        
        // Create task elements for each stored task
        storedTasks.forEach(function(taskText) {
            // Call addTask with save = false to avoid duplication
            addTask(taskText, false);
        });
    }

    // Function to save tasks to Local Storage
    function saveTasksToStorage() {
        const tasks = [];
        // Get all task items from the list
        const taskItems = taskList.querySelectorAll('li span:first-child');
        
        taskItems.forEach(function(taskSpan) {
            tasks.push(taskSpan.textContent);
        });
        
        // Save tasks array to Local Storage as JSON string
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Function to add a new task
    // The 'save' parameter controls whether to save to Local Storage
    function addTask(taskText, save = true) {
        // If taskText is passed as a parameter, use it
        // Otherwise, get it from the input field
        if (typeof taskText === 'undefined') {
            taskText = taskInput.value.trim();
        }

        // Check if the input is not empty
        if (taskText === "") {
            alert("Please enter a task!");
            return; // Exit the function if input is empty
        }

        // Create a new list item element for the task
        const taskItem = document.createElement('li');
        
        // Create a span for the task text
        const taskTextSpan = document.createElement('span');
        taskTextSpan.textContent = taskText;
        
        // Add click event to mark task as completed
        taskTextSpan.addEventListener('click', function() {
            taskTextSpan.classList.toggle('completed');
        });

        // Create a remove button
        const removeButton = document.createElement('button');
        removeButton.textContent = "Remove";
        removeButton.className = 'remove-btn';
        
        // Add click event listener to the remove button
        removeButton.addEventListener('click', function() {
            // Remove the task item from the list
            taskList.removeChild(taskItem);
            // Update Local Storage after removal
            saveTasksToStorage();
        });

        // Append elements to the task item
        taskItem.appendChild(taskTextSpan);
        taskItem.appendChild(removeButton);
        
        // Append the task item to the task list
        taskList.appendChild(taskItem);
        
        // Clear the input field if we're adding from user input
        if (save) {
            taskInput.value = "";
            
            // Save tasks to Local Storage
            const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            storedTasks.push(taskText);
            localStorage.setItem('tasks', JSON.stringify(storedTasks));
        }
        
        // Focus back on the input field for convenience
        taskInput.focus();
    }

    // Attach event listener to the "Add Task" button
    addButton.addEventListener('click', function() {
        addTask(undefined, true); // true means save to Local Storage
    });

    // Attach event listener to the input field for Enter key press
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask(undefined, true); // true means save to Local Storage
        }
    });
});