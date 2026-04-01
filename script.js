function addTask() {
  const input = document.getElementById("input");
  const task = input.value.trim();

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <span onclick="toggleTask(this)">${task}</span>
    <button onclick="deleteTask(this)">❌</button>
  `;

  document.getElementById("list").appendChild(li);

  input.value = "";
}

function deleteTask(button) {
  button.parentElement.remove();
}

function toggleTask(span) {
  span.classList.toggle("completed");
}