import api from '@/lib/axios';
import type { LoginPayload, AuthResponse } from '@/types/auth.types';

export const loginService = async (payload: LoginPayload): Promise<AuthResponse> => {
  const res = await api.post('/auth/login', payload);
  return res.data.data;
};