import type { FieldValues, Path } from "react-hook-form";

export interface InputCompProps<T extends FieldValues> extends React.InputHTMLAttributes<HTMLInputElement> {
    name: Path<T>;
    label: string;
    isViewOnly?: boolean
    rows?: number;
}
