let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

// ADD TASK
addBtn.addEventListener("click", function () {
  let taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  let li = document.createElement("li");

  // Create task name
  let span = document.createElement("span");
  span.textContent = taskText;

  // Mark as completed when clicked
  span.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  // Delete button
  let deleteBtn = document.createElement("span");
  deleteBtn.textContent = "✖";
  deleteBtn.classList.add("delete");

  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
});
