const taskForm = document.querySelector("#task-add");
const taskInput = document.querySelector("#task-add-input");
const taskButton = document.querySelector("#task-button");
const taskList = document.querySelector("#task-list");

let storagetasks = localStorage.getItem('tasks');

let tasks = [];

if (storagetasks) {
    tasks = storagetasks.split(",");
}

taskForm.addEventListener('submit', function(event) {
    event.preventDefault();
});

taskButton.addEventListener('click', function() {
    addTask();
});

const addTask = () => {
    const taskText = taskInput.value;
    if (taskText == '') {
        alert("Введіть текст завдання");
        return;
    }

    //Тут 0 в кінці для реалізації зберігання стану виконання завдання, щоб при перезавантаженні не скидалось закреслення
    tasks.push(taskText + "/0");
    
    localStorage.setItem('tasks', tasks);

    renderTask();

    taskInput.value = "";
}

const renderTask = () => {
    if (tasks) {
        taskList.innerHTML = '';
        tasks.forEach((task, index) => {
            const [text, doneStr] = task.split("/");

            let done = false;
            if (doneStr == "1") {
                done = true;
            }

            const div = document.createElement('div');
            const input = document.createElement('input');
            const label = document.createElement('label');
            const deleteButton = document.createElement('button');

            div.classList.add("task-div");

            input.id = "task-" + index;
            input.type = "checkbox";
            input.classList.add("task-input")
            input.checked = done;

            label.htmlFor = input.id;
            label.innerText = text;
            label.classList.add("task-label");

            deleteButton.innerText = "Видалити";
            deleteButton.classList.add("task-delete");

            const check = () => {
                if (input.checked) {
                    label.style.textDecoration = 'line-through';
                } else {
                    label.style.textDecoration = 'none';
                }
            }

            check();

            input.addEventListener('change', function() {
                tasks[index] = text + "/" + (input.checked ? "1" : "0");
                localStorage.setItem('tasks', tasks);
                check();
            });

            deleteButton.addEventListener('click', function() {
                tasks.splice(index, 1);
                localStorage.setItem('tasks', tasks);
                renderTask();
            });

            div.appendChild(input);
            div.appendChild(label);
            div.appendChild(deleteButton);
            taskList.appendChild(div);
        });
    }
}

renderTask();