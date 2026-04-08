import { Todo } from "../todos/models/todo.model";

const Filters = {
  All: "all",
  Completed: "Completed",
  Pending: "Pending",
};

const state = {
  todos: [
    new Todo("Piedra del alma"),
    new Todo("Piedra del infinito"),
    new Todo("Piedra del tiempo"),
  ],
  filter: Filters.All,
};

const initStore = () => {
  console.log(state);
  console.log("initStore 🥑");
};

const loadStore = () => {
  throw new Error("Not implemented");
};

/**
 *
 * @param {String} description
 */
const addTodo = (description) => {
  throw new Error("Not implemented");
};

/**
 *
 * @param {String} todoId
 */
const toggleTodo = (todoId) => {
  throw new Error("Not implemented");
};

/**
 *
 * @param {String} todoId
 */
const deleteTodo = (todoId) => {
  throw new Error("Not implemented");
};

const deleteCompleted = () => {
  throw new Error("Not implemented");
};

const setFilter = (newFiler = Filters.All) => {
  throw new Error("Not implemented");
};

const getCurrentFilter = () => {
  throw new Error("Not implemented");
};

export default {
  initStore,
  loadStore,
  addTodo,
  toggleTodo,
  deleteTodo,
  deleteCompleted,
  setFilter,
  getCurrentFilter,
};
