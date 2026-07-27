import { environment } from '../../../environments/environment';

export interface ApiConfig {
  readonly baseUrl: string;
  readonly prefix: string;
  readonly apiUrl: string;
}

export const apiConfig: ApiConfig = {
  ...environment.api,
  apiUrl: `${environment.api.baseUrl}${environment.api.prefix}`,
};
