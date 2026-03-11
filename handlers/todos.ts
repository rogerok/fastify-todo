import type { FastifyReply, FastifyRequest } from 'fastify';

export const getTodoHandler = (request: FastifyRequest, reply: FastifyReply) => {
  reply.send('second try');
};
