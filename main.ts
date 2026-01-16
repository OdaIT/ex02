const input = document.querySelector("#taskInput") as HTMLInputElement;
const button = document.querySelector("#addBtn") as HTMLButtonElement;
const list = document.querySelector("#taskList") as HTMLUListElement;
const output = document.querySelector("#output") as HTMLDivElement;
const items = document.querySelectorAll("#taskList li");
const cleanB = document.getElementById("cleanButton");

button.addEventListener("click", () => {
let taskText: string = input.value;

  for (let i = 0; i < items.length; i++) { // faz com que caso a tarefa já exista, o user receba um alert e nao seja adicionado à lista
    if(items[i].textContent == taskText){
      alert("Tarefa já existe");
      input.value = "";
      taskText  = "";
    }
  }

  if (taskText === "") {
    return;
  }

  const li = document.createElement("li");
  li.textContent = taskText;
  list.appendChild(li);
  input.value = "";

});

type Department = "Vendas" | "Marketing" | "IT";

interface Task {
  user: string;
  task: string;
  department:Department;
  concluded: boolean;
  conclusion_date? : Date;
}

class TaskClass implements Task{
  user: string;
  task: string;
  department: Department;
  concluded: boolean;
  conclusion_date? : Date;

  constructor(user: string, task: string,department:Department){
    this.user = user;
    this.task = task;
    this.department = department;
    this.concluded = false;
  }
}

 const listTask : Task[] = [];

 const el = document.getElementById("taskList");

 if (el) {
  listTask.forEach(tarefa => {
    const li = document.createElement("li");
    li.textContent = tarefa.task;
    el.appendChild(li);
    console.log(tarefa.task);
  });
};

function myFunction() {
  document.getElementById("taskList").innerHTML = "";
}

