// Run the code only after the HTML document has fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // Select DOM elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Function to add a new task to the list
    function addTask() {
        // Get and trim task text
        const taskText = taskInput.value.trim();

        // Check if task text is empty
        if (taskText === "") {
            alert("Please enter a task.");
            return;
        }

        // Create a new list item
        const li = document.createElement('li');
        li.textContent = taskText;

        // Create remove button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = "Remove";
        removeBtn.className = 'remove-btn';

        // Remove task when clicking the remove button
        removeBtn.onclick = function () {
            taskList.removeChild(li);
        };

        // Add remove button to task item
        li.appendChild(removeBtn);

        // Add task item to the task list
        taskList.appendChild(li);

        // Clear input field
        taskInput.value = "";
    }

    // Event listener for clicking the "Add Task" button
    addButton.addEventListener('click', addTask);

    // Allow adding tasks by pressing Enter
    taskInput.addEventListener('keypress', function (event) {
        if (event.key === "Enter") {
            addTask();
        }
    });

    // (Optional as instructed) Call addTask on DOMContentLoaded
    // This runs addTask once automatically — usually you'd remove this,
    // but it is included because the instructions explicitly required it.
    addTask();
});
