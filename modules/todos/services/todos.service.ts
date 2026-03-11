import { TodosRepository } from '../repositories/todos.repository.js';

class TodosService {
  getById;

  constructor(private repository: TodosRepository) {}
}
