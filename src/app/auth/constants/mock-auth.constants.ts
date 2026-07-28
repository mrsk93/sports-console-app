import { AuthRole, AuthUser, LoginRequest } from '../models/auth.model';

export interface MockAuthAccount {
  readonly credentials: LoginRequest;
  readonly user: AuthUser;
  readonly token: string;
}

const createMockAccount = (role: AuthRole, email: string, password: string): MockAuthAccount => ({
  credentials: { email, password },
  user: {
    id: `mock-${role}-user`,
    email,
    name: role,
    role,
  },
  token: `mock-${role}-session-token`,
});

export const MOCK_AUTH_ACCOUNTS = [
  createMockAccount('admin', 'admin@buzzer.dev', 'admin123'),
  createMockAccount('user', 'user@buzzer.dev', 'user123'),
  createMockAccount('moderator', 'moderator@buzzer.dev', 'moderator123'),
  createMockAccount('organisation', 'org@buzzer.dev', 'organisation123'),
] as const satisfies readonly MockAuthAccount[];

export const MOCK_AUTH_CREDENTIALS = MOCK_AUTH_ACCOUNTS[0].credentials;
export const MOCK_AUTH_USER = MOCK_AUTH_ACCOUNTS[0].user;
export const MOCK_AUTH_TOKEN = MOCK_AUTH_ACCOUNTS[0].token;
