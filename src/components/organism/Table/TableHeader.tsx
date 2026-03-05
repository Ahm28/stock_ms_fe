/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { TableHead, TableRow } from "@/components/ui/table";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { RenderTableHeaderProps } from "@/types/components/table.types";


export function RenderTableHeader({
    headers,
    sortKey,
    sortDirection,
    onSort,
}: RenderTableHeaderProps) {

    const handleSort = (key: string, sortable?: boolean) => {
        if (sortable && onSort) {
            onSort(key);
        }
    };

    const getSortIcon = (key: string, sortable?: boolean) => {
        if (!sortable) return null
    
        // Check if this column is actively being sorted
        const isActive = sortKey === key
    
        if (isActive) {
          return sortDirection === "ASC" ? (
            <ArrowUp className="ml-2 size-4" />
          ) : (
            <ArrowDown className="ml-2 size-4" />
          )
        }
    
        return <ArrowUpDown className="ml-2 size-4 opacity-50" />
      }

    const getAlignmentClass = (align?: string) => {
        switch (align) {
            case "center":
                return "text-center";
            case "right":
                return "text-right";
            default:
                return "text-left";
        }
    };

    return (
        <TableRow>
      {headers?.map((header) => {
        const isActive = sortKey === header.key
        return (
            <TableHead
                key={header.key}
                className={cn(
                    "group/header",
                    header.className,
                    getAlignmentClass(header.align)
                )}
                style={{ width: header.width }}
            >
                {header.sortable ? (
                <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                        "h-8 px-2 flex items-center gap-1 transition-colors w-full",
                        getAlignmentClass(header.align),
                        "hover:bg-accent",
                        isActive && "bg-accent/50"
                    )}
                    onClick={() => handleSort(header.key, header.sortable)}
                >
                    <span
                        className={cn(
                            "text-sm font-medium transition-colors",
                            isActive
                            ? "text-foreground font-semibold"
                            : "text-muted-foreground group-hover/header:text-foreground"
                        )}
                    >
                        {header.label}
                    </span>
                    {getSortIcon(header.key, header.sortable)}
                </Button>
                ) : (
                <span
                    className={cn(
                    "text-sm font-medium text-muted-foreground transition-colors",
                    "group-hover/header:text-foreground"
                    )}
                >
                    {header.label}
                </span>
                )}
            </TableHead>
            )
        })}
        </TableRow>
    );
}