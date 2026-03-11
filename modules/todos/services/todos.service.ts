import { todosRepository, TodosRepository } from '../repositories/todos.repository.js';
import type { CreateTodoRequestModel } from '../schemas/todos.schema.js';

class TodosService {
  constructor(private repository: TodosRepository) {}

  getById = (id: string) => {
    // TODO: Maybe it's better to return null?
    return this.repository.findById(id);
  };

  getAll = () => {
    return this.repository.todos;
  };

  delete = (id: string) => {
    this.repository.delete(id);
  };

  put = (id: string, data: CreateTodoRequestModel) => {
    this.repository.put({
      id: id,
      completed: data.completed,
      title: data.title,
    });
  };

  post = (data: CreateTodoRequestModel) => {
    this.repository.post({
      title: data.title,
      completed: data.completed,
      id: crypto.randomUUID(),
    });
  };
}

export const todosService = new TodosService(todosRepository);
