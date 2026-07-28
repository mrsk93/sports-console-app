import { Environment } from './environment.model';

export const developmentEnvironment: Environment = {
  production: false,
  useMockApi: false,
  api: {
    baseUrl: 'https://buzzer-game-moderation-backend.vercel.app',
    prefix: '/api',
  },
};

export const environment = developmentEnvironment;
