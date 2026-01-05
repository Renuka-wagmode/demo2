let todos = [];

function addTodo() {
  const input = document.getElementById("todoInput");
  const text = input.value;

  if (text === "") return;

  todos.push(text);
  renderTodos();
  input.value = "";
}

function renderTodos() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  todos.forEach((todo) => {
    list.innerHTML += `<li>${todo}</li>`;
  });
}
