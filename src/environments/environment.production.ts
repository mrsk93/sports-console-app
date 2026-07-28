import { Environment } from './environment.model';

export const productionEnvironment: Environment = {
  production: true,
  api: {
    baseUrl: 'https://buzzer-game-moderation-backend.vercel.app',
    prefix: '/api',
  },
};
