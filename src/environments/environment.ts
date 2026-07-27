import { Environment } from './environment.model';

export const environment: Environment = {
  production: true,
  api: {
    baseUrl: 'https://buzzer-game-moderation-backend.vercel.app',
    prefix: '/api',
  },
};
