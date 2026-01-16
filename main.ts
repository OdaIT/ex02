const input = document.querySelector("#taskInput") as HTMLInputElement;
const button = document.querySelector("#addBtn") as HTMLButtonElement;
const list = document.querySelector("#taskList") as HTMLUListElement;
const output = document.querySelector("#output") as HTMLDivElement;

button.addEventListener("click", () => {
  const taskText: string = input.value;

  if (taskText === "") {
    return;
  }

  const li = document.createElement("li");
  li.textContent = taskText;

  list.appendChild(li);
  input.value = "";

});

interface Tarefa {
  id: number;
  titulo: string;
  concluida?: boolean;
}

class TarefaClass implements Tarefa{
  id: number;
  titulo: string;
  concluida: boolean;

  constructor(id: number, titulo: string, concluida: boolean){
    this.id = id;
    this.titulo = titulo;
    this.concluida = concluida;
  }
}

 const listaTarefas : Tarefa[] = [];

 const el = document.getElementById("taskList");

 if (el) {
  listaTarefas.forEach(tarefa => {
    const li = document.createElement("li");
    li.textContent = tarefa.titulo;
    el.appendChild(li);
    console.log(tarefa.titulo);
  });
};