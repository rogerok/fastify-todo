import type {
  CreateTodoRequestModel,
  GetTodoResponseModel,
  GetTodosResponseModel,
} from '../schemas/todos.schema.js';

export interface ITodosRepository {
  put(todo: GetTodoResponseModel): void;
  post(todo: CreateTodoRequestModel): void;
  delete(id: string): void;
}

export class TodosRepository implements ITodosRepository {
  todos: GetTodosResponseModel = [];

  put = (todo: GetTodoResponseModel): void => {
    const idx = this.findIndex(todo.id);

    if (idx > -1) {
      this.todos[idx] = {
        ...this.todos[idx],
        ...todo,
      };
    }
  };

  post = (todo: CreateTodoRequestModel): void => {
    this.todos.push({
      id: crypto.randomUUID(),
      completed: todo.completed,
      title: todo.title,
    });
  };

  delete = (id: string): void => {
    const idx = this.findIndex(id);

    if (idx > -1) {
      this.todos.splice(idx, 1);
    }
  };

  findById = (id: string) => {
    return this.todos.find((t) => t.id === id) ?? null;
  };

  private findIndex = (id: string): number => {
    return this.todos.findIndex((t) => t.id === id);
  };
}

export const todosRepository = new TodosRepository();
