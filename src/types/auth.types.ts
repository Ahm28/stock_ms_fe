export interface LoginPayload {
    email: string;
    password: string;
  }
  
  export interface User {
    id: string;
    name: string;
    email: string;
    role: 'super_admin' | 'admin' | 'operator';
    operator_id?: string;
  }
  
  export interface AuthResponse {
    token: string;
    user: User;
  }
