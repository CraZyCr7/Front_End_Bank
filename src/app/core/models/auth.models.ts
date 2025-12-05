export interface LoginRequest {
    username: string;
    password: string;
  }
  
  export interface AuthResponse {
    token: string;
    // optionally: user info fields if backend returns them
    // user?: { id: number; username: string; email?: string; }
  }

  export interface RegisterRequest {
    username: string;
    email?: string;
    password: string;
    fullName?: string;
  }
  