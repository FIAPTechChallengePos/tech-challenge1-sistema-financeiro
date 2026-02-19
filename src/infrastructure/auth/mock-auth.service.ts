import type { IAuthService } from "../../application/ports/auth.port";
import type { User, AuthSession } from "../../domain/entities/user.entity";

const DEMO_EMAIL = "usuario@email.com";
const DEMO_PASSWORD = "senha";

const SESSION_DURATION_MS = 15 * 60 * 1000;

const DEMO_USER: User = {
  id: "1",
  email: DEMO_EMAIL,
  name: "Usuário Teste",
};

function generateToken(): string {
  return `tk_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export class MockAuthService implements IAuthService {
  async login(email: string, password: string): Promise<AuthSession | null> {
    const normalizedEmail = normalizeEmail(email);
    const trimmedPassword = password.trim();
    if (normalizedEmail !== DEMO_EMAIL || trimmedPassword !== DEMO_PASSWORD) {
      return null;
    }
    const token = generateToken();
    const expiresAt = Date.now() + SESSION_DURATION_MS;
    return { user: DEMO_USER, token, expiresAt };
  }

  async validateToken(token: string): Promise<User | null> {
    if (!token.startsWith("tk_")) return null;
    return DEMO_USER;
  }
}