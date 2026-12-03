const STORAGE_KEY = "todo-tasks";

export let tasks = [];

// Tehtävien lataaminen localStoragesta
export function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    tasks = saved ? JSON.parse(saved) : [];

    if (!Array.isArray(tasks)) {
      tasks = [];
    }
  } catch (error) {
    console.error("Lataus epäonnistui:", error);
    tasks = [];
  }
}

// Tehtävien tallentaminen localStorageen
export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}