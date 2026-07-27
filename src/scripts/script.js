let tasks=[];

function addTask(){
    let input=document.getElementById("taskInput");

    tasks.push(input.value);

    displayTasks();

    input.value="";
}
function displayasks(){
    let list=document.getElementById("taskList");

    list.innerHTML="";

    tasks.forEach((task,index )=>{

        let li=document.createElement("li");

        li.innerHTML=

        task+
        " <button onclick='deleteTask("+index+")'>Delete</button>";

        list.appendChild(li);


    });

    document.getElementById("counter").innerHTML=tasks.length;

}

function deleteTask(index){
    tasks.splice(index,1);
    displayTasks();
}