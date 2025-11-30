document.addEventListener('DOMContentLoaded', function() {
    // Select DOM Elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Load tasks from Local Storage when page loads
    loadTasks();

    // Function to load tasks from Local Storage
    function loadTasks() {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        storedTasks.forEach(taskText => {
            // Create task in DOM without saving to Local Storage (to avoid duplication)
            createTaskElement(taskText, false);
        });
    }

    // Function to create a task element (separated from addTask for reusability)
    function createTaskElement(taskText, saveToStorage = true) {
        // Create new list item for the task
        const listItem = document.createElement('li');
        listItem.textContent = taskText;
        
        // Create remove button
        const removeButton = document.createElement('button');
        removeButton.textContent = "Remove";
        removeButton.className = 'remove-btn';
        
        // Add onclick event to remove button
        removeButton.onclick = function() {
            removeTask(taskText, listItem);
        };
        
        // Append remove button to list item
        listItem.appendChild(removeButton);
        
        // Append list item to task list
        taskList.appendChild(listItem);

        // Save to Local Storage if requested
        if (saveToStorage) {
            saveTaskToStorage(taskText);
        }
    }

    // Create the addTask Function
    function addTask() {
        // Retrieve and trim the task input value
        const taskText = taskInput.value.trim();
        
        // Check if task text is empty
        if (taskText === "") {
            alert("Please enter a task!");
            return; // Exit the function if input is empty
        }
        
        // Create the task element and save to Local Storage
        createTaskElement(taskText, true);
        
        // Clear the input field
        taskInput.value = "";
    }

    // Function to save a task to Local Storage
    function saveTaskToStorage(taskText) {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        storedTasks.push(taskText);
        localStorage.setItem('tasks', JSON.stringify(storedTasks));
    }

    // Function to remove a task from both DOM and Local Storage
    function removeTask(taskText, listItem) {
        // Remove from DOM
        taskList.removeChild(listItem);
        
        // Remove from Local Storage
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        const updatedTasks = storedTasks.filter(task => task !== taskText);
        localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    }

    // Attach event listener to Add Task button
    addButton.addEventListener('click', addTask);

    // Attach event listener to input field for Enter key
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });
});