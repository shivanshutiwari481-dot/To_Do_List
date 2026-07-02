const taskInput=document.getElementById("taskInput");
const taskList=document.getElementById("taskList");
const taskCount=document.getElementById("taskCount");

let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function updateCount(){
taskCount.innerText=`${tasks.length} Tasks`;
}

function displayTasks(type="all"){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

if(type==="completed" && !task.completed) return;
if(type==="pending" && task.completed) return;

let li=document.createElement("li");

if(task.completed)
li.classList.add("completed");

li.innerHTML=`
<span>${task.text}</span>

<div class="actions">

<button class="complete" onclick="toggleTask(${index})">
${task.completed ? "Undo":"Done"}
</button>

<button class="delete" onclick="deleteTask(${index})">
Delete
</button>

</div>
`;

taskList.appendChild(li);

});

updateCount();
saveTasks();

}

function addTask(){

let text=taskInput.value.trim();

if(text===""){
alert("Please enter a task");
return;
}

tasks.push({
text:text,
completed:false
});

taskInput.value="";
displayTasks();

}

function toggleTask(index){
tasks[index].completed=!tasks[index].completed;
displayTasks();
}

function deleteTask(index){

if(confirm("Delete this task?")){
tasks.splice(index,1);
displayTasks();
}

}

function clearCompleted(){

tasks=tasks.filter(task=>!task.completed);
displayTasks();

}

function filterTasks(type){
displayTasks(type);
}

displayTasks();