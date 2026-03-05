/* eslint-disable @typescript-eslint/no-explicit-any */
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import type { InputCompProps } from '@/types/components/input.types';

const InputComp = React.forwardRef<HTMLInputElement, InputCompProps<any>>(
    ({ name, placeholder, className, label, type, required, isViewOnly, ...props }, ref) => {
        const { control } = useFormContext()
        return (
            <Controller
                name={name}
                control={control}
                render={({ 
                    field: { onChange, value },
                    fieldState: { invalid, error }
                }) => (
                    <div className='space-y-1'>
                        <Label htmlFor={name}>{label}{required && <span className='text-[#F04438]'>*</span>}</Label>

                        {
                            isViewOnly ? (
                                <div className="flex h-9 items-center">
                                    <span className="text-sm text-foreground">{value || "-"}</span>
                                </div>
                            ) : (
                                <Input
                                    id={name}
                                    type={type}
                                    placeholder={placeholder}
                                    ref={ref}
                                    className={cn(
                                        className
                                    )}
                                    value={value}
                                    onChange={(event) => {
                                        const value = event.target.value;
                                        onChange({
                                        ...event,
                                        target: {
                                            ...event.target,
                                            value,
                                        },
                                        });
                                    }}
                                    {...props}
                                />
                            )
                        }
                    {
                        invalid && (
                        <label className="label">
                            <div className="text-xs label-text-alt text-[#F04438]">
                            {error?.message}
                            </div>
                        </label>
                        )
                    }
                    </div>
                )}
            />
        )
    }
);

InputComp.displayName = "InputComp";

export default InputComp