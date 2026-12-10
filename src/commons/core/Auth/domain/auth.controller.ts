import { AuthRepositoryImpl } from "@commons/core/Auth/infrastructure/auth.repository.impl";
import { HttpService } from "@commons/services/http.service";
import type { AuthRequest } from "./auth.type";
import { GetUserUseCase, LoginUseCase, RegisterUseCase } from "./auth.usecase";

export class AuthController {
  private readonly loginUseCase: LoginUseCase;
  private readonly registerUseCase: RegisterUseCase;
  private readonly getUserUseCase: GetUserUseCase;

  constructor() {
    const repository = new AuthRepositoryImpl(new HttpService());
    this.loginUseCase = new LoginUseCase(repository);
    this.registerUseCase = new RegisterUseCase(repository);
    this.getUserUseCase = new GetUserUseCase(repository);
  }

  login(payload: AuthRequest.login) {
    return this.loginUseCase.execute(payload);
  }

  register(payload: AuthRequest.register) {
    return this.registerUseCase.execute(payload);
  }

  getUser(token: string) {
    return this.getUserUseCase.execute(token);
  }
}
