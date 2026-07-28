import { Environment } from './environment.model';
import { productionEnvironment } from './environment.production';

export const environment: Environment = {
  production: false,
  api: productionEnvironment.api,
};
