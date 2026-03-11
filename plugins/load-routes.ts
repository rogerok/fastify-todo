import type { FastifyInstance } from 'fastify';
import autoLoad from '@fastify/autoload';
import path from 'path';
import type { FastifyPluginOptions } from 'fastify/types/plugin.js';
import { fileURLToPath } from 'node:url';

export const loadRoutes = async (
  fastify: FastifyInstance,
  options: Pick<FastifyPluginOptions, 'ignoreRoutesPattern'>,
) => {
  await fastify.register(autoLoad, {
    dir: path.join(path.dirname(fileURLToPath(import.meta.url)), '../modules'),
    dirNameRoutePrefix: false,
    ignorePattern: options.ignoreRoutesPattern,
    options: {
      prefix: 'api',
    },
    matchFilter: (path: string) =>
      ['.route.ts', '.route.js'].some((prefix) => path.endsWith(prefix)),
  });
};
