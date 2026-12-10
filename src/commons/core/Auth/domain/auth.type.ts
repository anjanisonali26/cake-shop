export namespace AuthRequest {
  export type login = { email: string; password: string };
  export type register = login & { first_name: string; last_name: string };
}

export namespace AuthResponse {
  export type session = { accessToken: string; expiresAt: string };
}
