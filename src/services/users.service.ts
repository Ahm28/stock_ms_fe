import api from '@/lib/axios';
import type { User } from '@/types/auth.types';
import type { PaginationInterface, PaginationResponse } from '@/types/common.type';

export const getUsers = async (params: PaginationInterface): Promise<PaginationResponse<User>> => {
  const res = await api.get('/user', {params});
  return res.data;
};

export const detailUser = async (id: string): Promise<User> => {
  const res = await api.get(`/user/${id}`);
  return res.data.data;
};

export const updateUser = async (id: string, payload: User): Promise<User> => {
  const res = await api.patch(`/user/${id}`, payload);
  return res.data.data;
};

export const createUser = async (payload: User): Promise<User> => {
  const res = await api.post(`/user`, payload);
  return res.data.data;
};

export const deleteUser = async (id: string): Promise<User> => {
  const res = await api.delete(`/user/${id}`);
  return res.data.data;
};