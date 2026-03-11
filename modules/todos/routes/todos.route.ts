import { GetTodoResponseSchema, GetTodosParamsSchema } from '../schemas/todos.schema.js';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import type { ZodFastifyInstance } from '../../../index.js';
import { getTodoHandler } from '../handlers/todos.handler.js';

export default async function (fastify: ZodFastifyInstance) {
  fastify.withTypeProvider<ZodTypeProvider>().get(
    '/todos/:id',
    {
      schema: {
        params: GetTodosParamsSchema,
        response: {
          200: GetTodoResponseSchema,
        },
      },
    },
    getTodoHandler,
  );
}
