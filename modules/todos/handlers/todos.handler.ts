import type { RouteHandlerMethod } from 'fastify';

export const getTodoHandler: RouteHandlerMethod = (request, reply) => {
  reply.send('second try');
};
