async function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value;
    
    if (taskText ==="") {
        alert ("Digite uma tarefa");
        return;
    }

    const response = await fetch("http://localhost:3000/tasks",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({text: taskText})
    });

    if (!response.ok) {
        alert("Erro ao adicionar tarefa");
        return;
    }

    input.value = "";
    loadTasks();
}

async function toggleTask(id) {
    const response = await fetch(`http://localhost:3000/tasks/${id}`,{
        method: "PUT"
    });
    
    if (!response.ok) {
        alert("Erro ao concluir a tarefa");
        return;
    }

    await loadTasks();

}

async function deleteTask(id) {
    const response = await fetch(`http://localhost:3000/tasks${id}`, {
        method: "DELETE"
    });

    if (!response.ok){
        alert("Erro ao remover tarefa");
        return;
    }

    await loadTasks();
}

async function loadTasks() {
    const response = await fetch("http://localhost:3000/tasks");
    const tasks = await response.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = task.text;
        
        if (task.completed) {
            span.classList.add("completed");
        }

        const completedButton = document.createElement("button");
        completedButton.textContent = "✅";
        completedButton.onclick = () => toggleTask(task.id);
        
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "❌";
        deleteButton.onclick = () => toggleTask(task.id)

        li.appendChild(span);
        li.appendChild(completedButton);
        li.appendChild(deleteButton);

        list.appendChild(li);
    });
    
}

loadTasks();