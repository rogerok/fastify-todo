import { type AppOptions, buildApp } from './app.js';
import { loadRoutes } from './plugins/load-routes.js';

const options: AppOptions = {
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'HH:MM:ss',
        ignore: 'pid,hostname',
      },
    },
  },
};

const start = async () => {
  const app = await buildApp(options);

  try {
    await loadRoutes(app, {
      ignoreRoutesPattern: '/\\.test\\.ts/',
    });
    await app.listen({
      port: 8080,
      host: 'localhost',
    });
  } catch (e) {
    app.log.fatal(e);

    process.exit(1);
  }
};

start();
