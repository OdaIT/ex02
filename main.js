var input = document.querySelector("#taskInput");
var button = document.querySelector("#addBtn");
var list = document.querySelector("#taskList");
var output = document.querySelector("#output");
button.addEventListener("click", function () {
    var taskText = input.value;
    if (taskText === "") {
        return;
    }
    var li = document.createElement("li");
    li.textContent = taskText;
    list.appendChild(li);
    input.value = "";
});
var TarefaClass = /** @class */ (function () {
    function TarefaClass(id, titulo, concluida) {
        this.id = id;
        this.titulo = titulo;
        this.concluida = concluida;
    }
    return TarefaClass;
}());
var listaTarefas = [];
var el = document.getElementById("taskList");
if (el) {
    listaTarefas.forEach(function (tarefa) {
        var li = document.createElement("li");
        li.textContent = tarefa.titulo;
        el.appendChild(li);
        console.log(tarefa.titulo);
    });
}
;
