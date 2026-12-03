import { renderTasks } from "./taskView.js";
import { addTask } from "./tasks.js";
import {loadTasks} from "./storage.js"

// Sovelluksen käynnistys
function init() {
  loadTasks();
  renderTasks();

  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
      return;
    }

    addTask(text);
    renderTasks();

    input.value = "";
    input.focus();
  });
}

init();
