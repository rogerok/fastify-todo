import {
  CreateTodoRequestSchema,
  TodoResponseSchema,
  TodosResponseSchema,
  TodoParamsSchema,
  UpdateTodoRequestSchema,
} from '../schemas/todos.schema.js';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import {
  ErrorResponseSchema,
  SuccessResponseSchema,
} from '../../../shared/sсhemas/response.schema.js';
import { todosService } from '../services/todos.service.js';
import { SuccessResponse } from '../../../shared/constants/responses.js';
import type { ZodFastifyInstance } from '../../../app.js';

export default async function (fastify: ZodFastifyInstance) {
  fastify.withTypeProvider<ZodTypeProvider>().get(
    '/todos/:id',
    {
      schema: {
        params: TodoParamsSchema,
        response: {
          200: TodoResponseSchema,
          404: ErrorResponseSchema,
        },
      },
    },
    (request, reply) => {
      const id = request.params.id;
      const todo = todosService.getById(id);

      if (todo) {
        reply.send(todo);
      } else {
        reply.code(404).send({
          status: 'error',
          msg: 'Todo not found',
        });
        return;
      }
    },
  );

  fastify.withTypeProvider<ZodTypeProvider>().post(
    '/todos',
    {
      schema: {
        body: CreateTodoRequestSchema,
        response: {
          201: SuccessResponseSchema,
        },
      },
    },
    (request, reply) => {
      todosService.post(request.body);

      reply.code(201).send(SuccessResponse);
    },
  );

  fastify.withTypeProvider<ZodTypeProvider>().get(
    '/todos',
    {
      schema: {
        response: {
          200: TodosResponseSchema,
        },
      },
    },
    (_, reply) => {
      reply.code(200).send(todosService.getAll());
    },
  );

  fastify.withTypeProvider<ZodTypeProvider>().delete(
    '/todos/:id',
    {
      schema: {
        params: TodoParamsSchema,
        response: {
          200: SuccessResponseSchema,
        },
      },
    },
    (request, reply) => {
      todosService.delete(request.params.id);

      reply.code(200).send(SuccessResponse);
    },
  );

  fastify.withTypeProvider<ZodTypeProvider>().put(
    '/todos/:id',
    {
      schema: {
        params: TodoParamsSchema,
        body: UpdateTodoRequestSchema,
        response: {
          201: SuccessResponseSchema,
        },
      },
    },

    (request, reply) => {
      todosService.put(request.params.id, request.body);

      reply.code(201).send(SuccessResponse);
    },
  );
}
