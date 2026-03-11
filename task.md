2. сделать TODO app на fasitfy: GET /todos - все тудушки, GET /todos/:id - по айди одно, POST /todos - создание, DELETE
   /todos/:id, PATCH /todos - обновление тудушки. хранить в памяти, иметь сваггер доку через @fastify/swagger-ui +
   @fastify/swagger + регистрировать плагины и роутер через @fastify/autoload

```ts

async function loadRoutes(
    fastify: FastifyInstance,
    options: Pick<CreateServerOptions, 'ignoreRoutesPattern'> = {},
) {
    await fastify.register(AutoLoad, {
        dir: path.join(__dirname, '../modules'),
        dirNameRoutePrefix: false,
        ignorePattern: options.ignoreRoutesPattern,
        options: {
            prefix: 'api',
        },
        matchFilter: (path: string) =>
            ['.route.ts', '.route.js'].some((postfix) => path.endsWith(postfix)),
    });
}

```