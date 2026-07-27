import { apiConfig } from './api-config';

describe('api configuration', () => {
  it('exposes the configured development backend API boundary', () => {
    expect(apiConfig.apiUrl).toBe('http://localhost:3000/api');
    expect(apiConfig.prefix).toBe('/api');
  });
});
