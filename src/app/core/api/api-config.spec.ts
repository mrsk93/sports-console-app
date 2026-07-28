import { apiConfig } from './api-config';
import { productionEnvironment } from '../../../environments/environment.production';

describe('api configuration', () => {
  it('exposes the configured development API boundary', () => {
    expect(apiConfig.apiUrl).toBe('https://buzzer-game-moderation-backend.vercel.app/api');
    expect(apiConfig.prefix).toBe('/api');
  });

  it('keeps the production backend API boundary in the production environment', () => {
    expect(`${productionEnvironment.api.baseUrl}${productionEnvironment.api.prefix}`).toBe(
      'https://buzzer-game-moderation-backend.vercel.app/api'
    );
  });
});
