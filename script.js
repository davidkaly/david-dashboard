
const timeEl = document.getElementById("time");
const dateEl = document.getElementById("date");
const themeBtn = document.getElementById("themeBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function updateClock() {
  const now = new Date();
  timeEl.textContent = now.toLocaleTimeString();
  dateEl.textContent = now.toDateString();
}
setInterval(updateClock, 1000);
updateClock();

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

document.getElementById("addTask").addEventListener("click", () => {
  if (taskInput.value.trim() === "") return;
  const li = document.createElement("li");
  li.textContent = taskInput.value;
  taskList.appendChild(li);
  taskInput.value = "";
});
