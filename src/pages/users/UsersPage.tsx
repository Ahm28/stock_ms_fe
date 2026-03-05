/* eslint-disable react-hooks/preserve-manual-memoization */
import { LimitSelect } from "@/components/molecules/LimitSelect";
import { CardComp } from "@/components/organism/Card/CardComp";
import InputComp from "@/components/organism/Input/InputComp";
import InputPassword from "@/components/organism/Input/InputPassword";
import { InputSelectComp } from "@/components/organism/Input/InputSelectComp";
import { CustomModal } from "@/components/organism/Modal/CustomModal";
import { DeleteConfirmModal } from "@/components/organism/Modal/DeleteConfirmModal";
import { TableComp } from "@/components/organism/Table/TableComp";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useQueryParams } from "@/hooks/useAppendParam";
import { getInitials } from "@/lib/utils";
import { createUser, deleteUser, getUsers, updateUser } from "@/services/users.service";
import type { User } from "@/types/auth.types";
import type { TableHeaderItem } from "@/types/components/table.types";
import { useMutation, useQuery } from "@tanstack/react-query";
import { MoreHorizontal, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

export default function UserPage() {
    const { entries, setQueryParams } = useQueryParams();
    const [isOpenEdit, setIsOpenEdit] = useState(false);
    const [isOpenCreate, setIsOpenCreate] = useState(false);
    const [isOpenDelete, setIsOpenDelete] = useState(false);
    const [userId, setUserId] = useState("");

    // Methods
    const methods = useForm({})

    const createUserMutation = useMutation({
        mutationFn: (data: User) => createUser(data),
        onSuccess: () => {
            setIsOpenEdit(false);
            refetch();
        }
    })

    const updateUserMutation = useMutation({
        mutationFn: (data: User) => updateUser(userId, data),
        onSuccess: () => {
            setIsOpenEdit(false);
            refetch();
        }
    })

    const deleteUserMutation = useMutation({
        mutationFn: () => deleteUser(userId),
        onSuccess: () => {
            setIsOpenDelete(false);
            refetch();
        }
    })

    // Fetch Users
    const { data, isLoading, refetch } = useQuery({
        queryKey: ["users", entries],
        queryFn: async () => {
            const { page, limit, search } = entries;
            const response = await getUsers({
                page: page ?? 1,
                limit,
                search
            });
            return response;
        },
        placeholderData: (previousData) => previousData,
    });

    const headers: TableHeaderItem<User>[] = useMemo(() => [
        {
            key: "name",
            label: 'Name',
            align: "left",
            width: "30%",
            render: ({ item }) => (
                <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {getInitials(item.name)}
                        </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{item.name}</p>
                    </div>
                </div>
            )
        },
        {
            key: "name",
            label: 'Email',
            align: "left",
            width: "30%",
            render: ({ item }) => (
                <span className="text-sm">
                    {item?.email || "-"}
                </span>
            )
        },
        {
            key: "name",
            label: 'Role',
            align: "left",
            width: "30%",
            render: ({ item }) => (
                <span className="text-sm capitalize">
                    {item?.role || "-"}
                </span>
            )
        },
        {
            key: "name",
            label: 'Operator Id',
            align: "left",
            width: "30%",
            render: ({ item }) => (
                <span className="text-sm">
                    {item?.operator_id || "-"}
                </span>
            )
        },
        {
            key: "action",
            label: "Action",
            align: "right",
            width: "80px",
            render: ({ item}) => (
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
                    onClick={() => {
                        methods.reset({
                            name: item.name,
                            email: item.email,
                            role: item.role,
                            operator_id: item.operator_id
                        })
                        setUserId(item.id)
                        setIsOpenEdit(true)
                    }}
                  >
                    <Pencil className="mr-2 size-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onClick={() => {
                        setUserId(item.id)
                        setIsOpenDelete(true)
                    }}
                  >
                    <Trash2 className="mr-2 size-4 text-destructive" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ),
          },
    ], [methods]);

    const onClose = () => {
        setIsOpenEdit(false);
        setIsOpenDelete(false);
        setIsOpenCreate(false);
        setUserId("");
        methods.reset({
            name: "",
            email: "",
            role: "",
            operator_id: ""
        });
    }

    const handleCreateUser = async () => {
        const data = methods.getValues() as User;
        createUserMutation.mutate(data);
    }

    const handleUpdateUser = async () => {
        const data = methods.getValues() as User;
        updateUserMutation.mutate(data);
    }

    const handleDeleteUser = () => {
        deleteUserMutation.mutate();
    }

  return (
    <div className="flex max-w-screen px-4 py-8">
        <CardComp label="All Users" addtionalHeader={
            <Button onClick={() => setIsOpenCreate(true)}>
                <Plus className="mr-2 size-4" />
                Add User
            </Button>
        }>
            <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <LimitSelect
                        // value={Number(entries?.limit || 10)}
                        // options={ITEMS_PER_PAGE_OPTIONS}
                        // onChange={(value: any) => handleLimitChange(Number(value))}
                    />

                    <div className="relative w-full sm:w-72">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Search products..."
                            // value={search}
                            // onChange={(e) => handleSearchChange(e.target.value)}
                            className="pl-9"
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

        <CustomModal
            isOpen={isOpenEdit}
            onClose={onClose}
            title="Edit Users"
            description="Please fill in the form below to Edit the user."
            variant="primary"
        >
            <div className="flex-1 overflow-auto px-6 py-4">
                <FormProvider {...methods}>
                    <form>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <InputComp name="name" placeholder="Name" label="Name" />
                                <InputComp name="email" placeholder="Email" label="Email" />
                            </div>
                            <InputComp name="operator_id" placeholder="Operator ID" label="Operator ID" />
                            <InputPassword name="password" placeholder="Password" label="Password" />
                        </div>
                    </form>
                </FormProvider>
            </div>
            <div className="flex sm:flex-row sm:justify-end sticky bottom-0 bg-white/80 supports-backdrop-filter:bg-white/60 backdrop-blur border-t px-6 py-4 flex-col-reverse md:flex-row gap-2 md:gap-3">
                <Button
                    variant="outline"
                    onClick={onClose}
                    disabled={updateUserMutation.isPending}
                    className="w-full sm:w-auto "
                >
                    Cancel
                </Button>
                <Button
                    variant="default"
                    type="button"
                    onClick={() => {
                        methods.handleSubmit(handleUpdateUser)();
                        onClose();
                    }}
                    disabled={updateUserMutation.isPending}
                    className="w-full sm:w-auto min-w-25"
                >
                    {updateUserMutation.isPending ? (
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            <span>Loading...</span>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center gap-2">
                            Save
                        </div>
                    )}
                </Button>
            </div>
        </CustomModal>
        
        <CustomModal
            isOpen={isOpenCreate}
            onClose={onClose}
            title="Create Users"
            description="Please fill in the form below to Create the user."
            variant="primary"
        >
            <div className="flex-1 overflow-auto px-6 py-4">
                <FormProvider {...methods}>
                    <form>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <InputComp name="name" placeholder="Name" label="Name" />
                                <InputComp name="email" placeholder="Email" label="Email" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <InputComp name="operator_id" placeholder="Operator ID" label="Operator ID" />
                                <InputSelectComp name="role" placeholder="Role" label="Role" items={[{ label: "Admin", value: "admin" }, { label: "Operator", value: "operator" }]} />
                            </div>
                            <InputPassword name="password" placeholder="Password" label="Password" />

                        </div>
                    </form>
                </FormProvider>
            </div>
            <div className="flex sm:flex-row sm:justify-end sticky bottom-0 bg-white/80 supports-backdrop-filter:bg-white/60 backdrop-blur border-t px-6 py-4 flex-col-reverse md:flex-row gap-2 md:gap-3">
                <Button
                    variant="outline"
                    onClick={onClose}
                    disabled={updateUserMutation.isPending}
                    className="w-full sm:w-auto "
                >
                    Cancel
                </Button>
                <Button
                    variant="default"
                    type="button"
                    onClick={() => {
                        methods.handleSubmit(handleCreateUser)();
                        onClose();
                    }}
                    disabled={updateUserMutation.isPending}
                    className="w-full sm:w-auto min-w-25"
                >
                    {updateUserMutation.isPending ? (
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            <span>Loading...</span>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center gap-2">
                            Save
                        </div>
                    )}
                </Button>
            </div>
        </CustomModal>

        <DeleteConfirmModal
            isOpen={isOpenDelete}
            onClose={onClose}
            title="Delete User"
            description="Are you sure you want to delete this user?"
            confirmText="Delete"
            cancelText="Cancel"
            onConfirm={() => handleDeleteUser()}
        />
    </div>
  );
}