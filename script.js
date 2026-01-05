const input = document.getElementById("input");
const addBtn = document.getElementById("addbtn");
const list = document.getElementById("list");
console.log("list");

addBtn.addEventListener("click", addTodo);

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTodo();
  }
});

function addTodo() {
  if (input.value.trim() === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");

  const label = document.createElement("label");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");
  span.innerText = input.value;

  checkbox.addEventListener("change", () => {
    span.classList.toggle("checked");
  });

  label.appendChild(checkbox);
  label.appendChild(span);

  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "&times;";

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(label);
  li.appendChild(deleteBtn);

  list.appendChild(li);

  input.value = "";
}
