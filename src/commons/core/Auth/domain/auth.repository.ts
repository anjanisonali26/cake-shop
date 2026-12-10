import type { AuthRequest, AuthResponse } from "./auth.type";
import type { User } from "./user.model";

export abstract class AuthRepository {
  abstract login(payload: AuthRequest.login): Promise<AuthResponse.session>;
  abstract register(
    payload: AuthRequest.register,
  ): Promise<AuthResponse.session>;
  abstract getUser(token: string): Promise<User>;
}
