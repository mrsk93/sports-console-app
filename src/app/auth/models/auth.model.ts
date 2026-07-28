export type AuthRole = 'admin' | 'user' | 'moderator' | 'organisation';

export interface AuthUser {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly role: AuthRole;
}

export interface LoginRequest {
  readonly email: string;
  readonly password: string;
}

export interface LoginResponse {
  readonly token: string;
  readonly user: AuthUser;
}

export interface AuthApiError {
  readonly message?: string;
  readonly error?: string;
}
