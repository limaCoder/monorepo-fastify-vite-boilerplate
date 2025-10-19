import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { createExampleRoute } from './create-example';
import { getExampleRoute } from './get-example';
import { getExamplesRoute } from './get-examples';

const examplesController: FastifyPluginAsyncZod = async app => {
  app.register(createExampleRoute);
  app.register(getExampleRoute);
  app.register(getExamplesRoute);
};

export default examplesController;
