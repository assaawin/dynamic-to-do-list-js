// script.js

// Wait for the DOM to be fully loaded before executing JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Select DOM elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Load tasks from localStorage when the page loads
    loadTasksFromStorage();

    // Function to add a new task
    function addTask() {
        // Get and trim the task text from input field
        const taskText = taskInput.value.trim();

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
        
        // Create a remove button
        const removeButton = document.createElement('button');
        removeButton.textContent = "Remove";
        removeButton.className = 'remove-btn';
        
        // Add click event listener to the remove button
        removeButton.onclick = function() {
            // Remove the task item from the list
            taskList.removeChild(taskItem);
            // Update localStorage after removal
            saveTasksToStorage();
        };

        // Add click event to mark task as completed
        taskTextSpan.addEventListener('click', function() {
            taskTextSpan.classList.toggle('completed');
            saveTasksToStorage();
        });

        // Append elements to the task item
        taskItem.appendChild(taskTextSpan);
        taskItem.appendChild(removeButton);
        
        // Append the task item to the task list
        taskList.appendChild(taskItem);
        
        // Clear the input field
        taskInput.value = "";
        
        // Save tasks to localStorage
        saveTasksToStorage();
        
        // Focus back on the input field for convenience
        taskInput.focus();
    }

    // Function to save tasks to localStorage
    function saveTasksToStorage() {
        const tasks = [];
        // Get all task items from the list
        const taskItems = taskList.querySelectorAll('li');
        
        taskItems.forEach(function(taskItem) {
            const taskText = taskItem.querySelector('span').textContent;
            const isCompleted = taskItem.querySelector('span').classList.contains('completed');
            tasks.push({
                text: taskText,
                completed: isCompleted
            });
        });
        
        // Save tasks array to localStorage as JSON string
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    }

    // Function to load tasks from localStorage
    function loadTasksFromStorage() {
        // Get tasks from localStorage
        const savedTasks = localStorage.getItem('todoTasks');
        
        if (savedTasks) {
            try {
                const tasks = JSON.parse(savedTasks);
                
                // Clear existing tasks (if any)
                taskList.innerHTML = '';
                
                // Add each saved task to the list
                tasks.forEach(function(task) {
                    // Create a new list item element for the task
                    const taskItem = document.createElement('li');
                    
                    // Create a span for the task text
                    const taskTextSpan = document.createElement('span');
                    taskTextSpan.textContent = task.text;
                    
                    // Add completed class if task was marked as completed
                    if (task.completed) {
                        taskTextSpan.classList.add('completed');
                    }
                    
                    // Create a remove button
                    const removeButton = document.createElement('button');
                    removeButton.textContent = "Remove";
                    removeButton.className = 'remove-btn';
                    
                    // Add click event listener to the remove button
                    removeButton.onclick = function() {
                        // Remove the task item from the list
                        taskList.removeChild(taskItem);
                        // Update localStorage after removal
                        saveTasksToStorage();
                    };

                    // Add click event to mark task as completed
                    taskTextSpan.addEventListener('click', function() {
                        taskTextSpan.classList.toggle('completed');
                        saveTasksToStorage();
                    });

                    // Append elements to the task item
                    taskItem.appendChild(taskTextSpan);
                    taskItem.appendChild(removeButton);
                    
                    // Append the task item to the task list
                    taskList.appendChild(taskItem);
                });
            } catch (error) {
                console.error('Error loading tasks from localStorage:', error);
            }
        }
    }

    // Attach event listener to the "Add Task" button
    addButton.addEventListener('click', addTask);

    // Attach event listener to the input field for Enter key press
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });
});