// script.js

//Section1: TODOs
//TODO: REgister submissions from the user on the form
//TODO: Determine the value of the data submittied and add it to the JavaScript array called
//TODO: Call the render function to update the table with the new tasks


//script.js

//Section 2: App State Variables
let tasks = [];

const taskForm = document.getElementById("taskForm")
const taskTable = document.getElementById("taskTable")

//Function to handle form submissions
function handleSubmission(event) {
    event.preventDefault(); //no reloading page

    //Get form input vals
    const taskName = document.getElementById('taskName').value 
    const taskDescription = document.getElementById('taskDescription').value 
    const taskDeadline = document.getElementById('taskDeadline').value 

    //Validate input fields
    if(taskName == "" || taskDeadline == "") {
        alert('task name and dealine are required!!!');
    }

    //Update task array
    tasks.push({name: taskName, description: taskDescription, deadline: taskDeadline })
    render();
}

//func to render tasks in the table
function render() {
    //use array methods to make new table row of data for each item in array
    taskTable.innerHTML = tasks.map(task =>
        `
        <tr>
        <td>${task.name}</td>
        <td>${task.description}</td>
        <td>${task.deadline}</td>
        <td><button onclick="markTaskComplete(this)">Complete</button></td>
        <td><button onclick="removeTask(this)">Remove</button></td>
        </tr>
        `).join('');
}

//func to init the table
function init() {
    taskTable.innerHTML = ''; //clears table
    tasks = []; //resets task array
    render();
}

//Event listener for form submission
taskForm.addEventListener('submit', handleSubmission);

//Call the init function to set up the initial state of the app
init();