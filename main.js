var input = document.querySelector("#taskInput");
var button = document.querySelector("#addBtn");
var list = document.querySelector("#taskList");
var output = document.querySelector("#output");
var items = document.querySelectorAll("#taskList li");
var cleanB = document.getElementById("cleanButton");
button.addEventListener("click", function () {
    var taskText = input.value;
    for (var i = 0; i < items.length; i++) { // faz com que caso a tarefa já exista, o user receba um alert e nao seja adicionado à lista
        if (items[i].textContent == taskText) {
            alert("Tarefa já existe");
            input.value = "";
            taskText = "";
        }
    }
    if (taskText === "") {
        return;
    }
    var li = document.createElement("li");
    li.textContent = taskText;
    list.appendChild(li);
    input.value = "";
});
var TaskClass = /** @class */ (function () {
    function TaskClass(user, task, department) {
        this.user = user;
        this.task = task;
        this.department = department;
        this.concluded = false;
    }
    return TaskClass;
}());
var listTask = [];
var el = document.getElementById("taskList");
if (el) {
    listTask.forEach(function (tarefa) {
        var li = document.createElement("li");
        li.textContent = tarefa.task;
        el.appendChild(li);
        console.log(tarefa.task);
    });
}
;
function myFunction() {
    document.getElementById("taskList").innerHTML = "";
}
