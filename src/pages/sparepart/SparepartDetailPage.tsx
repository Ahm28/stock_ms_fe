import { CardComp } from "@/components/organism/Card/CardComp";
import { TableComp } from "@/components/organism/Table/TableComp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { detailSparepart } from "@/services/sparepart.service";
import type { TableHeaderItem } from "@/types/components/table.types";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowDownCircle,
  ArrowLeft,
  ArrowUpCircle,
  Box,
  Hash,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

// ─── Types ────────────────────────────────────────────────
type SparepartStatus =
  | "sparepart_normal_stock"
  | "sparepart_low_stock"
  | "sparepart_out_stock";

type HistoryCategory = "stock_in" | "stock_out";

type HistoryStatus =
  | "new_stock"
  | "return_stock"
  | "after_repair"
  | "stock_out";

interface SparepartHistory {
  id: string;
  category: HistoryCategory;
  description: string;
  qty: number;
  status: HistoryStatus;
  date: string;
  created_at: string;
  users: {
    id: string;
    name: string;
    email: string;
  };
}

interface SparepartDetail {
  id: string;
  code: string;
  name: string;
  number_sparepart: string | null;
  min_stock: number;
  max_stock: number;
  actual_stock: number;
  status: SparepartStatus;
  created_at: string;
  sparepart_history: SparepartHistory[];
}

// ─── Helpers ──────────────────────────────────────────────
const statusConfig: Record<SparepartStatus, { label: string; className: string }> = {
  sparepart_normal_stock: { label: "Normal", className: "bg-green-100 text-green-700 border-green-200" },
  sparepart_low_stock: { label: "Low Stock", className: "bg-yellow-100 text-yellow-700 border-yellow-200" },
  sparepart_out_stock: { label: "Out of Stock", className: "bg-red-100 text-red-700 border-red-200" },
};

const historyStatusConfig: Record<HistoryStatus, { label: string; className: string }> = {
  new_stock: { label: "New Stock", className: "bg-blue-100 text-blue-700 border-blue-200" },
  return_stock: { label: "Return", className: "bg-purple-100 text-purple-700 border-purple-200" },
  after_repair: { label: "After Repair", className: "bg-teal-100 text-teal-700 border-teal-200" },
  stock_out: { label: "Stock Out", className: "bg-orange-100 text-orange-700 border-orange-200" },
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("id-ID", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });

// ─── Stock Info Card ──────────────────────────────────────
function StockInfoCard({
  label,
  value,
  icon: Icon,
  iconClass,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  iconClass: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4">
      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconClass}`}>
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-xl font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );
}

// ─── Stock Progress Bar ───────────────────────────────────
function StockProgress({ actual, min, max }: { actual: number; min: number; max: number }) {
  const percentage = max > 0 ? Math.min((actual / max) * 100, 100) : 0;
  const isLow = actual <= min;
  const isEmpty = actual === 0;

  const barColor = isEmpty
    ? "bg-red-500"
    : isLow
    ? "bg-yellow-400"
    : "bg-green-500";

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
        <span>Stock level</span>
        <span>{percentage.toFixed(0)}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-100">
        <div
          className={`h-2 rounded-full transition-all ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
        <span>0</span>
        <span>Min: {min}</span>
        <span>Max: {max}</span>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────
export default function SparepartDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ["sparepart-detail", id],
    queryFn: async (): Promise<SparepartDetail> => {
      return detailSparepart(id!)
    },
    enabled: !!id,
  });

  const historyHeaders: TableHeaderItem<SparepartHistory>[] = useMemo(
    () => [
      {
        key: "category",
        label: "Type",
        align: "left",
        width: "10%",
        render: ({ item }) =>
          item.category === "stock_in" ? (
            <div className="flex items-center gap-1.5 text-green-600 font-medium text-sm">
              <ArrowUpCircle size={15} />
              In
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-orange-500 font-medium text-sm">
              <ArrowDownCircle size={15} />
              Out
            </div>
          ),
      },
      {
        key: "qty",
        label: "Qty",
        align: "left",
        width: "8%",
        render: ({ item }) => (
          <span className={`font-bold text-sm ${item.category === "stock_in" ? "text-green-600" : "text-orange-500"}`}>
            {item.category === "stock_in" ? "+" : "-"}{item.qty}
          </span>
        ),
      },
      {
        key: "status",
        label: "Status",
        align: "left",
        width: "15%",
        render: ({ item }) => {
          const cfg = historyStatusConfig[item.status];
          return (
            <Badge variant="outline" className={`text-xs ${cfg.className}`}>
              {cfg.label}
            </Badge>
          );
        },
      },
      {
        key: "description",
        label: "Description",
        align: "left",
        width: "30%",
        render: ({ item }) => (
          <span className="text-sm text-slate-600">{item.description || "-"}</span>
        ),
      },
      {
        key: "users",
        label: "By",
        align: "left",
        width: "15%",
        render: ({ item }) => (
          <div>
            <p className="text-sm font-medium">{item.users?.name || "-"}</p>
            <p className="text-xs text-muted-foreground">{item.users?.email || ""}</p>
          </div>
        ),
      },
      {
        key: "date",
        label: "Date",
        align: "left",
        width: "15%",
        render: ({ item }) => (
          <span className="text-sm text-slate-500">{formatDate(item.date)}</span>
        ),
      },
    ],
    []
  );

  const statusCfg = data?.status ? statusConfig[data.status] : null;
  const totalIn = data?.sparepart_history?.filter((h) => h.category === "stock_in").reduce((s, h) => s + h.qty, 0) ?? 0;
  const totalOut = data?.sparepart_history?.filter((h) => h.category === "stock_out").reduce((s, h) => s + h.qty, 0) ?? 0;

  return (
    <div className="flex flex-col px-4 py-8 gap-6 max-w-screen">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft size={18} />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Sparepart Detail</h1>
            <p className="text-sm text-muted-foreground">Stock information and history</p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-40 text-muted-foreground text-sm">
          Loading...
        </div>
      ) : (
        <>
          {/* Info + Stock section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

            {/* Sparepart Info */}
            <div className="lg:col-span-1 rounded-xl border border-slate-100 bg-white p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
                  <Box size={22} className="text-slate-600" strokeWidth={1.8} />
                </div>
                {statusCfg && (
                  <Badge variant="outline" className={`text-xs ${statusCfg.className}`}>
                    {statusCfg.label}
                  </Badge>
                )}
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-800">{data?.name}</h2>
                {data?.number_sparepart && (
                  <p className="text-sm text-muted-foreground">{data.number_sparepart}</p>
                )}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Hash size={14} />
                  <span>Code: <span className="font-mono font-medium text-slate-800">{data?.code}</span></span>
                </div>
              </div>

              <div className="pt-2">
                <StockProgress
                  actual={data?.actual_stock ?? 0}
                  min={data?.min_stock ?? 0}
                  max={data?.max_stock ?? 0}
                />
              </div>
            </div>

            {/* Stock Stats */}
            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-2 gap-4 content-start">
              <StockInfoCard
                label="Actual Stock"
                value={data?.actual_stock ?? 0}
                icon={Box}
                iconClass="bg-slate-100 text-slate-600"
              />
              <StockInfoCard
                label="Min Stock"
                value={data?.min_stock ?? 0}
                icon={AlertTriangle}
                iconClass="bg-yellow-50 text-yellow-600"
              />
              <StockInfoCard
                label="Total Stock In"
                value={totalIn}
                icon={TrendingUp}
                iconClass="bg-green-50 text-green-600"
              />
              <StockInfoCard
                label="Total Stock Out"
                value={totalOut}
                icon={TrendingDown}
                iconClass="bg-orange-50 text-orange-600"
              />
            </div>
          </div>

          {/* History Table */}
          <CardComp label="Stock History">
            <TableComp
              headers={historyHeaders}
              items={data?.sparepart_history ?? []}
              isLoading={isLoading}
              showPagination={false}
            />
          </CardComp>
        </>
      )}
    </div>
  );
}