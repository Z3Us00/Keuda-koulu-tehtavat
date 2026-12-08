const addBtn = document.querySelector('#addBtn');
const taskContainer = document.querySelector('#tasks');
const taskInput = document.querySelector('#taskName');

let tasks = load("app.tasks", []);

function addTask(){
    tasks.push({
        id: 0,
        text:"",
        done: false
    });
    save("app.tasks", tasks);

    const taskCard = document.createElement('article');
    const taskText = document.createElement('p')
    taskText.textContent = tasks.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Remove task";

    const checkbox = document.createElement('input');
    checkbox.type = "checkbox";
    checkbox.checked = tasks.done;

    const checkBoxLabel = document.createElement('label');
    checkBoxLabel.textContent = "Done"

    taskCard.append(taskText, checkBoxLabel, checkbox, deleteBtn);
    taskContainer.append(taskCard);
}
function deleteTask(){
    
}

function taskDone (){
    
}
taskInput.addEventListener("input", (event) => {
    tasks.text = event.target.value;
});

addBtn.addEventListener("click", () => {
    addTask();
});

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function load(key, fallback) {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : fallback;
}

