
export interface LimitSelectProps {
    value?: number;
    defaultValue?: number;
    options?: number[];
    onChange?: (value: string) => void;
    disabled?: boolean;
    className?: string;
}