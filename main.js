function todo(){

const form = document.querySelector(".form");
const mavzu = document.querySelector(".mavzu");
const date = document.querySelector(".date");
const time = document.querySelector(".time");
const todolist = document.querySelector(".todolist");

 if(mavzu.value.trim() === "" || mavzu.value === ""){
     alert("Mavzuni kiriting!");
     return;
 }
    const li = document.createElement("li");
    li.innerHTML = `
    <div class="all">
        <div class="mavzu_time">
            <strong class="mz">${mavzu.value}</strong>
            <p class="dt">${date.value || "--"}</p>
            <p class="tm">${time.value || "--"}</p>
        </div>
        <div class="func">
            <button class="done">Done</button>
            <button class="Edit">Edit</button>
            <button class="Delete">Delete</button>
            </div></div>`;
            todolist.append(li);

li.querySelector(".done").onclick = function (){
    
    if(li.querySelector(".mavzu_time").style.textDecoration === "line-through"){
       li.querySelector(".mavzu_time").style.textDecoration = "none";
    }
    else{
        li.querySelector(".mavzu_time").style.textDecoration = "line-through";
    }
} 

li.querySelector(".Delete").onclick = function (){
    li.remove();
}



li.querySelector(".Edit").onclick = function (){
    let edit = prompt();
    if(edit !== null && edit.trim() !== ""){
        li.querySelector("strong").textContent = edit;
    }
}

const result = {
    m: mavzu.value,
    d: date.value,
    t: time.value
}

console.log(result);            

    mavzu.value = "";
    date.value = "";
    time.value = "";
}