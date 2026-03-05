/* eslint-disable react-hooks/preserve-manual-memoization */
/* eslint-disable react-hooks/static-components */
import { LimitSelect } from "@/components/molecules/LimitSelect";
import { CardComp } from "@/components/organism/Card/CardComp";
import InputComp from "@/components/organism/Input/InputComp";
import { InputSelectComp } from "@/components/organism/Input/InputSelectComp";
import { CustomModal } from "@/components/organism/Modal/CustomModal";
import { DeleteConfirmModal } from "@/components/organism/Modal/DeleteConfirmModal";
import { TableComp } from "@/components/organism/Table/TableComp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { useQueryParams } from "@/hooks/useAppendParam";
import { createSparepart, deleteSparepart, getSpareparts, stockInSparepart, stockOutSparepart, updateSparepart } from "@/services/sparepart.service";
import type { TableHeaderItem } from "@/types/components/table.types";
import { SparepartSchema, StockInSchema, StockOutSchema } from "@/types/sparepart/sparepart.validation";
import type { Sparepart, sparepartPayload, SparepartStatus, StockInOutPayload } from "@/types/sparepart/spareparts.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useMemo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const statusConfig: Record<
  SparepartStatus,
  { label: string; className: string }
> = {
  sparepart_normal_stock: {
    label: "Normal Stock",
    className: "bg-green-100 text-green-700 border-green-200",
  },
  sparepart_low_stock: {
    label: "Low Stock",
    className: "bg-yellow-100 text-yellow-700 border-yellow-200",
  },
  sparepart_out_stock: {
    label: "Out of Stock",
    className: "bg-red-100 text-red-700 border-red-200",
  },
};

// ─── Page ─────────────────────────────────────────────────
export default function SparepartPage() {

  const { user } = useAuth();
  const navigate = useNavigate();
  const { entries, setQueryParams } = useQueryParams();

  const [isOpenAdd, setIsOpenAdd] = useState(false);
  const [isOpenEdit, setIsOpenEdit] = useState(false);
  const [isOpenDelete, setIsOpenDelete] = useState(false);
  const [isOpenStockIn, setIsOpenStockIn] = useState(false);
  const [isOpenStockOut, setIsOpenStockOut] = useState(false);
  const [sparepartId, setSparepartId] = useState("");

  const methods = useForm({
    resolver: zodResolver(SparepartSchema),
  });
  const stockInMethods = useForm({ 
    resolver: zodResolver(StockInSchema),
    defaultValues: { qty: "", description: "", status: "return_stock" } 
  });
  const stockOutMethods = useForm({ 
    resolver: zodResolver(StockOutSchema),
    defaultValues: { qty: "", description: ""} 
  });

  // ── Placeholder mutations (isi mutationFn sesuai service kamu) ──
  const createMutation = useMutation({
    mutationFn: async (data: sparepartPayload) => createSparepart(data),
    onSuccess: () => { setIsOpenAdd(false); refetch(); },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: sparepartPayload) => updateSparepart(sparepartId, data), // ganti: updateSparepartService(sparepartId, data)
    onSuccess: () => { setIsOpenEdit(false); refetch(); },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => deleteSparepart(sparepartId),
    onSuccess: () => { setIsOpenDelete(false); refetch(); },
  });

  const stockInMutation = useMutation({
    mutationFn: async (data: StockInOutPayload) => stockInSparepart(sparepartId, data),
    onSuccess: () => { setIsOpenStockIn(false); refetch(); stockInMethods.reset(); },
  });

  const stockOutMutation = useMutation({
    mutationFn: async (data: StockInOutPayload) => stockOutSparepart(sparepartId, data),
    onSuccess: () => { setIsOpenStockOut(false); refetch(); stockOutMethods.reset(); },
  });

  // ── Fetch ──
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["spareparts", entries],
    queryFn: async () => {
      const { page, limit, search } = entries;
      return getSpareparts({ page: page ?? 1, limit, search });
    },
    placeholderData: (prev) => prev,
  });

  // ── Table headers ──
  const headers: TableHeaderItem<Sparepart>[] = useMemo(
    () => [
      {
        key: "code",
        label: "Code",
        align: "left",
        width: "10%",
        render: ({ item }) => (
          <span className="font-mono text-sm font-medium">{item.code}</span>
        ),
      },
      {
        key: "name",
        label: "Name",
        align: "left",
        width: "20%",
        render: ({ item }) => (
          <div>
            <p className="font-medium text-sm">{item.name}</p>
            {item.number_sparepart && (
              <p className="text-xs text-muted-foreground">{item.number_sparepart}</p>
            )}
          </div>
        ),
      },
      {
        key: "actual_stock",
        label: "Stock",
        align: "left",
        width: "20%",
        render: ({ item }) => (
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">{item.actual_stock}</span>
            <span className="text-xs text-muted-foreground">
              / min {item.min_stock} / max {item.max_stock}
            </span>
          </div>
        ),
      },
      {
        key: "status",
        label: "Status",
        align: "left",
        width: "10%",
        render: ({ item }) => {
          const cfg = statusConfig[item.status];
          return (
            <Badge variant="outline" className={`text-xs ${cfg.className}`}>
              {cfg.label}
            </Badge>
          );
        },
      },
      {
        key: "action",
        label: "Action",
        align: "right",
        width: "80px",
        render: ({ item }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="size-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={() => navigate(`/spareparts/${item.id}`)}
              >
                <Eye className="mr-2 size-4" />
                See Detail
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              { 
                user?.role === "operator" && (
                  <div className="">
                    <DropdownMenuItem
                      onClick={() => {
                        setSparepartId(item.id);
                        setIsOpenStockIn(true);
                      }}
                    >
                      <ArrowUpCircle className="mr-2 size-4 text-green-600" />
                      Stock In
                    </DropdownMenuItem>
  
                    <DropdownMenuItem
                      onClick={() => {
                        setSparepartId(item.id);
                        setIsOpenStockOut(true);
                      }}
                    >
                      <ArrowDownCircle className="mr-2 size-4 text-orange-500" />
                      Stock Out
                    </DropdownMenuItem>
  
                    <DropdownMenuSeparator />
                  </div>
                ) 
              }

              {
                user?.role !== "operator" && (
                  <>
                    <DropdownMenuItem
                      onClick={() => {
                        methods.reset({
                          code: item.code,
                          name: item.name,
                          number_sparepart: item.number_sparepart || "",
                          min_stock: item.min_stock,
                          max_stock: item.max_stock,
                          actual_stock: item.actual_stock,
                        });
                        setSparepartId(item.id);
                        setIsOpenEdit(true);
                      }}
                    >
                      <Pencil className="mr-2 size-4" />
                      Edit
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    {/* Delete */}
                    <DropdownMenuItem
                      className="text-destructive focus:text-destructive"
                      onClick={() => {
                        setSparepartId(item.id);
                        setIsOpenDelete(true);
                      }}
                    >
                      <Trash2 className="mr-2 size-4 text-destructive" />
                      Delete
                    </DropdownMenuItem>
                  </>
                )
              }
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    [methods, navigate, user?.role]
  );

  // ── Handlers ──
  const onClose = () => {
    setIsOpenAdd(false);
    setIsOpenEdit(false);
    setIsOpenDelete(false);
    setIsOpenStockIn(false);
    setIsOpenStockOut(false);
    setSparepartId("");
    methods.reset();
  };

  const SparepartFormFields = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <InputComp name="code" placeholder="e.g. SP-001" label="Code" />
        <InputComp name="number_sparepart" placeholder="Part number" label="Part Number" />
      </div>
      <InputComp name="name" placeholder="Sparepart name" label="Name" />
      <div className="grid grid-cols-3 gap-4">
        <InputComp name="min_stock" placeholder="0" label="Min Stock" type="number" />
        <InputComp name="max_stock" placeholder="0" label="Max Stock" type="number" />
        <InputComp name="actual_stock" placeholder="0" label="Actual Stock" type="number" />
      </div>
    </div>
  );

  const ModalFooter = ({
    onCancel,
    onConfirm,
    isPending,
    confirmLabel = "Save",
  }: {
    onCancel: () => void;
    onConfirm: () => void;
    isPending: boolean;
    confirmLabel?: string;
  }) => (
    <div className="flex sm:flex-row sm:justify-end sticky bottom-0 bg-white/80 backdrop-blur border-t px-6 py-4 flex-col-reverse md:flex-row gap-2 md:gap-3">
      <Button variant="outline" onClick={onCancel} disabled={isPending} className="w-full sm:w-auto">
        Cancel
      </Button>
      <Button onClick={onConfirm} disabled={isPending} className="w-full sm:w-auto min-w-25">
        {isPending ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            <span>Loading...</span>
          </div>
        ) : confirmLabel}
      </Button>
    </div>
  );

  return (
    <div className="flex max-w-screen px-4 py-8">
      <CardComp
        label="Spareparts"
        addtionalHeader={
          <Button onClick={() => setIsOpenAdd(true)}>
            <Plus className="mr-2 size-4" />
            Add Sparepart
          </Button>
        }
      >
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <LimitSelect />
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search spareparts..."
                className="pl-9"
                onChange={(e) =>
                  setQueryParams({ search: e.target.value, page: 1 })
                }
              />
            </div>
          </div>

          <TableComp
            headers={headers}
            items={data?.data ?? []}
            isLoading={isLoading}
            showPagination={true}
            currentPage={data?.meta?.page ?? 1}
            totalPages={data?.meta?.totalPages ?? 1}
            onPageChange={(page: number) => setQueryParams({ page })}
          />
        </div>
      </CardComp>

      {/* ── Add Modal ── */}
      <CustomModal
        isOpen={isOpenAdd}
        onClose={onClose}
        title="Add Sparepart"
        description="Fill in the form below to add a new sparepart."
        variant="primary"
      >
        <div className="flex-1 overflow-auto px-6 py-4">
          <FormProvider {...methods}>
            <form><SparepartFormFields /></form>
          </FormProvider>
        </div>
        <ModalFooter
          onCancel={onClose}
          isPending={createMutation.isPending}
          onConfirm={() => methods.handleSubmit((data) =>{ createMutation.mutate(data)})()}
          confirmLabel="Add Sparepart"
        />
      </CustomModal>

      {/* ── Edit Modal ── */}
      <CustomModal
        isOpen={isOpenEdit}
        onClose={onClose}
        title="Edit Sparepart"
        description="Update the sparepart details below."
        variant="primary"
      >
        <div className="flex-1 overflow-auto px-6 py-4">
          <FormProvider {...methods}>
            <form><SparepartFormFields /></form>
          </FormProvider>
        </div>
        <ModalFooter
          onCancel={onClose}
          isPending={updateMutation.isPending}
          onConfirm={() => methods.handleSubmit((data) => updateMutation.mutate(data))()}
        />
      </CustomModal>

      {/* ── Stock In Modal ── */}
      <CustomModal
        isOpen={isOpenStockIn}
        onClose={onClose}
        title="Stock In"
        description="Add incoming stock for this sparepart."
        variant="primary"
      >
        <div className="flex-1 overflow-auto px-6 py-4">
          <FormProvider {...stockInMethods}>
            <form>
              <div className="space-y-4">
                <InputComp name="qty" label="Quantity" placeholder="0" type="number" />
                <InputComp name="description" label="Description" placeholder="e.g. New stock arrival" />
                <InputSelectComp name="status" label="Status" placeholder="new_stock / return_stock / after_repair" items={[
                  { label: "New Stock", value: "new_stock" },
                  { label: "Return Stock", value: "return_stock" },
                  { label: "After Repair", value: "after_repair" },
                ]} />
              </div>
            </form>
          </FormProvider>
        </div>
        <ModalFooter
          onCancel={onClose}
          isPending={stockInMutation.isPending}
          onConfirm={() => stockInMethods.handleSubmit((data) => stockInMutation.mutate(data))()}
          confirmLabel="Confirm Stock In"
        />
      </CustomModal>

      {/* ── Stock Out Modal ── */}
      <CustomModal
        isOpen={isOpenStockOut}
        onClose={onClose}
        title="Stock Out"
        description="Record outgoing stock for this sparepart."
        variant="primary"
      >
        <div className="flex-1 overflow-auto px-6 py-4">
          <FormProvider {...stockOutMethods}>
            <form>
              <div className="space-y-4">
                <InputComp name="qty" label="Quantity" placeholder="0" type="number" />
                <InputComp name="description" label="Description" placeholder="e.g. Used for maintenance" />
                <InputComp name="date" label="Date" placeholder="" type="datetime-local" />
              </div>
            </form>
          </FormProvider>
        </div>
        <ModalFooter
          onCancel={onClose}
          isPending={stockOutMutation.isPending}
          onConfirm={() => stockOutMethods.handleSubmit((data) => stockOutMutation.mutate(data))()}
          confirmLabel="Confirm Stock Out"
        />
      </CustomModal>

      {/* ── Delete Modal ── */}
      <DeleteConfirmModal
        isOpen={isOpenDelete}
        onClose={onClose}
        title="Delete Sparepart"
        description="Are you sure you want to delete this sparepart? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={() => deleteMutation.mutate()}
      />
    </div>
  );
}