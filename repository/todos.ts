import type { TodoModel, TodoPostRequestModel, TodosModel } from '../domain/todos.js';

class TodosRepository {
  todos: TodosModel = [];

  put = (todo: TodoModel): void => {
    const idx = this.findIndex(todo.id);

    if (idx) {
      this.todos[idx] = {
        ...this.todos[idx],
        ...todo,
      };
    }
  };

  post = (todo: TodoPostRequestModel): void => {
    this.todos.push({
      id: this.todos.length + 1,
      done: todo.done,
      text: todo.text,
    });
  };

  delete = (id: number) => {
    const idx = this.findIndex(id);

    if (idx) {
      this.todos.splice(idx, 1);
    }
  };

  private findIndex = (id: number): number | null => {
    const idx = this.todos.findIndex((t) => t.id === id);

    if (idx > -1) {
      return idx;
    }

    return null;
  };
}

export const todosRepository = new TodosRepository();
