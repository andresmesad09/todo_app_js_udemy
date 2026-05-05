import todoStore from "../store/todo.store";
import html from "./app.html?raw";
import { renderTodos } from "./use-cases/render-todos";

const ElementIds = {
  TodoList: ".todo-list",
  NewTodoInput: "#new-todo-input",
  ClearCompleted: ".clear-completed",
};

/**
 *
 * @param {String} elementId
 */
export const App = (elementId) => {
  const displayTodos = () => {
    const todos = todoStore.getTodos(todoStore.getCurrentFilter());
    renderTodos(ElementIds.TodoList, todos);
  };

  // funcion de inicializacion
  (() => {
    const app = document.createElement("div");
    app.innerHTML = html;
    document.querySelector(elementId).append(app);
    displayTodos();
  })();

  // referencias html
  const newDescriptionInput = document.querySelector(ElementIds.NewTodoInput);
  const todoListUL = document.querySelector(ElementIds.TodoList);
  const clearCompletedButton = document.querySelector(ElementIds.ClearCompleted);

  //Listener
  newDescriptionInput.addEventListener("keyup", (event) => {
    //13 es enter
    if (event.keyCode != 13) return;
    if (event.target.value.trim().lenght === 0) return;

    //insert al store
    todoStore.addTodo(event.target.value);
    displayTodos();
    // limpiar texto
    event.target.value = "";
  });

  //toggle todo
  todoListUL.addEventListener("click", (event) => {
    const element = event.target.closest("[data-id]");
    todoStore.toggleTodo(element.getAttribute("data-id"));
    displayTodos();
  });

  todoListUL.addEventListener("click", (event) => {
    const element = event.target.closest("[data-id]");
    const isDestroyElement = event.target.className === 'destroy';
    if (!element || !isDestroyElement) return;
    todoStore.deleteTodo(element.getAttribute("data-id"));
    displayTodos();
  });

  clearCompletedButton.addEventListener('click', (event) => {
    todoStore.deleteCompleted();
    displayTodos();
  })
};
