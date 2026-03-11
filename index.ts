import { fastify } from 'fastify';
import app from './app.js';

const server = fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: { colorize: true, translateTime: 'HH:MM:ss', ignore: 'pid,hostname' },
    },
  },
});

await server.register(app);
await server.listen({ port: 8080, host: 'localhost' });
