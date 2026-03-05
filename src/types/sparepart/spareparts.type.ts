import type { User } from "../auth.types";

export type SparepartStatus =
  | "sparepart_normal_stock"
  | "sparepart_low_stock"
  | "sparepart_out_stock";

export interface Sparepart {
    id: string;
    code: string;
    name: string;
    number_sparepart: string | null;
    min_stock: number;
    max_stock: number;
    actual_stock: number;
    status: SparepartStatus;
    created_at: string;
}

export interface SparepartHistory {
  id: string;
  category: "stock_in" | "stock_out";
  qty: number;
  status: "return_stock" | "new_stock" | "after_repair";
  description: string;
  date: string;
  created_at: string;
  users: User;
}

export interface SparepartDetail extends Sparepart {
  sparepart_history: SparepartHistory[]
}

export interface sparepartPayload {
    code: string;
    name: string;
    number_sparepart: string | null;
    min_stock: number;
    max_stock: number;
    actual_stock: number;
}

export interface StockInOutPayload {
    qty: number;
    status?: 'return_stock' | 'new_stock' | 'after_repair';
    description: string;
}
