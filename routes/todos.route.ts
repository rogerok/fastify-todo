import type { FastifyInstance } from 'fastify';
import { getTodoHandler } from '../handlers/todos.js';
import type { TodoGetRequestModel } from '../domain/todos.js';

export default async function (fastify: FastifyInstance) {
  fastify.get<{ Params: TodoGetRequestModel }>('/todos/:id', getTodoHandler);
  fastify.post('/todos', getTodoHandler);
}
