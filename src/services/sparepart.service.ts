import api from '@/lib/axios';
import type { PaginationInterface, PaginationResponse } from '@/types/common.type';
import type { Sparepart, SparepartDetail, sparepartPayload, StockInOutPayload } from '@/types/sparepart/spareparts.type';

export const getSpareparts = async (params: PaginationInterface): Promise<PaginationResponse<Sparepart>> => {
  const res = await api.get('/sparepart', {params});
  return res.data;
};

export const detailSparepart = async (id: string): Promise<SparepartDetail> => {
  const res = await api.get(`/sparepart/${id}`);
  return res.data.data;
};

export const updateSparepart = async (id: string, payload: sparepartPayload): Promise<Sparepart> => {
  const res = await api.put(`/sparepart/${id}`, payload);
  return res.data.data;
};

export const createSparepart = async (payload: sparepartPayload): Promise<Sparepart> => {
  const res = await api.post(`/sparepart`, payload);
  return res.data.data;
};

export const deleteSparepart = async (id: string): Promise<Sparepart> => {
  const res = await api.delete(`/sparepart/${id}`);
  return res.data.data;
};

export const stockInSparepart = async (id: string, payload: StockInOutPayload): Promise<Sparepart> => {
  const res = await api.post(`/sparepart/${id}/stock-in`, payload);
  return res.data.data;
};

export const stockOutSparepart = async (id: string, payload: StockInOutPayload): Promise<Sparepart> => {
  const res = await api.post(`/sparepart/${id}/stock-out`, payload);
  return res.data.data;
};