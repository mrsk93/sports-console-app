import { Environment } from './environment.model';

export const environment: Environment = {
  production: false,
  api: {
    baseUrl: 'http://localhost:3000',
    prefix: '/api',
  },
};
