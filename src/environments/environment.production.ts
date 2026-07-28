import { Environment } from './environment.model';

export const productionEnvironment: Environment = {
  production: true,
  useMockApi: true,
  api: { baseUrl: '', prefix: '' },
};
