import type { AuthRepository } from "./auth.repository";
import type { AuthRequest } from "./auth.type";

export class LoginUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  execute(payload: AuthRequest.login) {
    return this.authRepository.login(payload);
  }
}

export class RegisterUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  execute(payload: AuthRequest.register) {
    return this.authRepository.register(payload);
  }
}

export class GetUserUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  execute(token: string) {
    return this.authRepository.getUser(token);
  }
}
