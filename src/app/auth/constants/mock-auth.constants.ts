import { AuthRole, AuthUser, LoginRequest } from '../models/auth.model';

export interface MockAuthAccount {
  readonly credentials: LoginRequest;
  readonly user: AuthUser;
  readonly token: string;
}

const createMockAccount = (role: AuthRole, email: string, password: string, name: string): MockAuthAccount => ({
  credentials: { email, password },
  user: {
    id: `mock-${role}-user`,
    email,
    name,
    role,
  },
  token: `mock-${role}-session-token`,
});

export const MOCK_AUTH_ACCOUNTS = [
  createMockAccount('admin', 'admin@buzzer.dev', 'admin123', 'Admin User'),
  createMockAccount('user', 'user@buzzer.dev', 'user123', 'Regular User'),
  createMockAccount('moderator', 'moderator@buzzer.dev', 'moderator123', 'Content Moderator'),
  createMockAccount('organisation', 'org@buzzer.dev', 'organisation123', 'Organisation Admin'),
] as const satisfies readonly MockAuthAccount[];

export const MOCK_AUTH_CREDENTIALS = MOCK_AUTH_ACCOUNTS[0].credentials;
export const MOCK_AUTH_USER = MOCK_AUTH_ACCOUNTS[0].user;
export const MOCK_AUTH_TOKEN = MOCK_AUTH_ACCOUNTS[0].token;
