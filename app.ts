import { fastify, type FastifyServerOptions } from 'fastify';

export type AppOptions = Partial<FastifyServerOptions>;

export const buildApp = async (options: AppOptions = {}) => {
  return fastify(options);
};
