import z from "zod";

export const SparepartSchema = z.object({
    name: z.string().nonempty('Name is required'),
    code: z.string().nonempty('Code is required'),
    number_sparepart: z.string().nonempty('Part number is required'),
    min_stock: z.coerce.number().min(0, 'Min stock must be at least 0'),
    max_stock: z.coerce.number().min(0, 'Max stock must be at least 0'),
    actual_stock: z.coerce.number().min(0, 'Actual stock must be at least 0'),
});

export const StockOutSchema = z.object({
    qty: z.coerce.number().min(0, 'Quantity must be at least 0'),
    description: z.string().nonempty('Description is required'),
});

export const StockInSchema = z.object({
    qty: z.coerce.number().min(0, 'Quantity must be at least 0'),
    description: z.string().nonempty('Description is required'),
    status: z.enum(['return_stock', 'new_stock', 'after_repair']).default('return_stock'),
});