// components/molecules/LimitSelect.tsx
import type { LimitSelectProps } from "@/types/components/limit.types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";


export function LimitSelect({
    value,
    defaultValue = 10,
    options = [10, 25, 50],
    onChange,
    disabled = false,
    className,
}: LimitSelectProps) {
    return (
        <div className="flex items-center gap-2">
            <Select
                value={value?.toString()}
                defaultValue={defaultValue.toString()}
                onValueChange={onChange}
                disabled={disabled}
            >
                <SelectTrigger className={className || "w-[100px]"}>
                    <SelectValue placeholder="Limit" />
                </SelectTrigger>
                <SelectContent>
                    {options.map((option) => (
                        <SelectItem key={option} value={option.toString()}>
                            {option}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground whitespace-nowrap">
                Items per page
            </p>
        </div>
    );
}