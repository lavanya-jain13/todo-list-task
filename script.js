const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    addTask(taskText);
    taskInput.value = ""; 
  }
});


taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTaskBtn.click();
  }
});

function addTask(text) {
  const li = document.createElement("li");
  li.className = "flex items-center justify-between bg-gray-100 px-4 py-2 rounded-full";

  li.innerHTML = `
    <div class="flex items-center gap-3">
      <div class="w-5 h-5 border-2 border-gray-400 rounded-full cursor-pointer"></div>
      <span class="text-gray-700">${text}</span>
    </div>
    <button class="text-gray-400 hover:text-red-500 text-xl">&times;</button>
  `;

  const checkbox = li.querySelector("div > div");
  const span = li.querySelector("div > span");
  checkbox.addEventListener("click", () => {
    checkbox.classList.toggle("bg-red-500");
    checkbox.classList.toggle("text-white");
    checkbox.innerHTML = checkbox.classList.contains("bg-red-500") ? "✔" : "";
    span.classList.toggle("line-through");
    span.classList.toggle("text-gray-500");
    span.classList.toggle("text-gray-700");
  });

  const deleteBtn = li.querySelector("button");
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  taskList.appendChild(li);
}
