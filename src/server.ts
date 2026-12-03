import express from 'express';
import cors from 'cors';
import { courseRouter } from './routes/courseRoutes.js';
import { instructorRouter } from './routes/instructorRoutes.js';
import { pisteRouter } from './routes/pisteRoutes.js';
import { registrationRouter } from './routes/registrationRoutes.js';
import { skierRouter } from './routes/skierRoutes.js';
import { subscriptionRouter } from './routes/subscriptionRoutes.js';
import { openApiSpec, renderSwaggerHtml } from './openapi.js';

const app = express();
const PORT = Number(process.env.PORT ?? 3000);
const CONTEXT_PATH = process.env.CONTEXT_PATH ?? '/stationSki';

app.use(cors());
app.use(express.json());

// Mount OpenAPI docs and UI
const sendDocsJson = (_req: express.Request, res: express.Response) => {
  res.json(openApiSpec);
};
const sendSwaggerUi = (_req: express.Request, res: express.Response) => {
  res.type('html').send(renderSwaggerHtml());
};

app.get('/', sendSwaggerUi);
app.get('/swagger-ui', sendSwaggerUi);
app.get('/swagger-ui/index.html', sendSwaggerUi);
app.get('/swagger-ui.html', sendSwaggerUi);
app.get('/v3/api-docs', sendDocsJson);

app.get(CONTEXT_PATH, sendSwaggerUi);
app.get(`${CONTEXT_PATH}/swagger-ui`, sendSwaggerUi);
app.get(`${CONTEXT_PATH}/swagger-ui/index.html`, sendSwaggerUi);
app.get(`${CONTEXT_PATH}/swagger-ui.html`, sendSwaggerUi);
app.get(`${CONTEXT_PATH}/v3/api-docs`, sendDocsJson);

// Mount API routes both at root and at /stationSki (matching application.properties context-path)
const mountApiRoutes = (prefix: string) => {
  app.use(`${prefix}/course`, courseRouter);
  app.use(`${prefix}/instructor`, instructorRouter);
  app.use(`${prefix}/piste`, pisteRouter);
  app.use(`${prefix}/registration`, registrationRouter);
  app.use(`${prefix}/skier`, skierRouter);
  app.use(`${prefix}/subscription`, subscriptionRouter);
};

mountApiRoutes('');
if (CONTEXT_PATH && CONTEXT_PATH !== '/') {
  mountApiRoutes(CONTEXT_PATH);
}

app.get('/health', (_req, res) => {
  res.json({ status: 'UP', service: 'gestion-station-skii' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`StationSKI API server listening on http://0.0.0.0:${PORT} (context path: ${CONTEXT_PATH})`);
});
