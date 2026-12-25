import {
  coreServices,
  createBackendPlugin,
} from '@backstage/backend-plugin-api';
import { createRouter } from './router';

/**
 * Cloud Resource Action Hub backend plugin
 *
 * @public
 */
export const resourceActionhubPlugin = createBackendPlugin({
  pluginId: 'resource-actionhub',
  register(env) {
    env.registerInit({
      deps: {
        logger: coreServices.logger,
        config: coreServices.rootConfig,
        httpRouter: coreServices.httpRouter,
        httpAuth: coreServices.httpAuth,
      },
      async init({ logger, config, httpRouter, httpAuth }) {
        logger.info('Initializing Cloud Resource Action Hub backend plugin');

        // Set auth policies first, before mounting the router
        httpRouter.addAuthPolicy({
          path: '/health',
          allow: 'unauthenticated'
        });

        // Create and mount the router
        const router = await createRouter({
          logger,
          config,
          httpAuth,
        });

        httpRouter.use(router);

        logger.info('Cloud Resource Action Hub backend plugin initialized successfully');
      },
    });
  },
});