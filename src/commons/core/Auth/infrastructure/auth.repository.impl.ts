import type { AuthRepository } from "@commons/core/Auth/domain/auth.repository";
import type {
  AuthRequest,
  AuthResponse,
} from "@commons/core/Auth/domain/auth.type";
import type { User } from "@commons/core/Auth/domain/user.model";
import type { HttpService } from "@commons/services/http.service";

// Auth is limited to 3 requests per 10 s, so retrying quickly is pointless.
export class AuthRepositoryImpl implements AuthRepository {
  constructor(private readonly http: HttpService) {}

  login(payload: AuthRequest.login) {
    return this.http.post<AuthResponse.session>("/login", payload, {
      retry: false,
    });
  }

  register(payload: AuthRequest.register) {
    return this.http.post<AuthResponse.session>("/register", payload, {
      retry: false,
    });
  }

  getUser(token: string) {
    return this.http.get<User>("/customer", { token });
  }
}
