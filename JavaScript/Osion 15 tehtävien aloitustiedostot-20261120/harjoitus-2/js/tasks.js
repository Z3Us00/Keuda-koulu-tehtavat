import {tasks, saveTasks} from "./storage.js"
// Uuden tehtävän lisääminen
export function addTask(tasks, text) {
  const task = {
    id: crypto.randomUUID(),
    text: text,
    completed: false,
  };

  return [...tasks, task];
}
// Tehtävän tilan vaihtaminen
export function toggleTask(tasks, id) {
    return tasks.map((task) =>
        task.id === id ? {...task, completed: !task.completed } :task,
    );
}

// Tehtävän poistaminen
export function deleteTask(tasks, id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
}
