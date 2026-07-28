import { apiConfig } from './api-config';
import { developmentEnvironment } from '../../../environments/environment.development';
import { productionEnvironment } from '../../../environments/environment.production';

describe('api configuration', () => {
  it('uses the backend API boundary in the local development environment', () => {
    expect(apiConfig.apiUrl).toBe('https://buzzer-game-moderation-backend.vercel.app/api');
    expect(apiConfig.prefix).toBe('/api');
  });

  it('does not expose a remote API boundary in the hosted environment', () => {
    expect(`${developmentEnvironment.api.baseUrl}${developmentEnvironment.api.prefix}`).toBe(
      'https://buzzer-game-moderation-backend.vercel.app/api'
    );
    expect(developmentEnvironment.useMockApi).toBe(false);
    expect(`${productionEnvironment.api.baseUrl}${productionEnvironment.api.prefix}`).toBe('');
    expect(productionEnvironment.useMockApi).toBe(true);
  });
});
