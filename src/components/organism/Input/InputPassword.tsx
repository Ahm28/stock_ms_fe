/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import React, { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import type { InputCompProps } from '@/types/components/input.types';

const InputPassword = React.forwardRef<HTMLInputElement, InputCompProps<any>>(
    ({ name, placeholder = '••••••••••••••••', className, label = 'Password', required, isViewOnly, ...props }, ref) => {
        const { control } = useFormContext();
        const [isVisible, setIsVisible] = useState(false);

        return (
            <Controller
                name={name}
                control={control}
                render={({ 
                    field: { onChange, value },
                    fieldState: { invalid, error }
                }) => (
                    <div className='space-y-1'>
                        <Label htmlFor={name}>
                            {label}
                            {required && <span className='text-[#F04438]'>*</span>}
                        </Label>

                        {isViewOnly ? (
                            <div className="flex h-9 items-center">
                                <span className="text-sm text-foreground">••••••••</span>
                            </div>
                        ) : (
                            <div className='relative'>
                                <Input
                                    id={name}
                                    type={isVisible ? 'text' : 'password'}
                                    placeholder={placeholder}
                                    ref={ref}
                                    className={cn('pr-9', className)}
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
                                <Button
                                    type='button'
                                    variant='ghost'
                                    size='icon'
                                    onClick={() => setIsVisible(prevState => !prevState)}
                                    className='text-white focus-visible:ring-ring/50 absolute inset-y-0 right-0 rounded-l-none hover:text-white/80'
                                    tabIndex={-1}
                                >
                                    {isVisible ? <EyeOffIcon className='h-4 w-4' /> : <EyeIcon className='h-4 w-4' />}
                                    <span className='sr-only'>{isVisible ? 'Hide password' : 'Show password'}</span>
                                </Button>
                            </div>
                        )}

                        {invalid && (
                            <label className="label">
                                <div className="text-xs label-text-alt text-[#F04438]">
                                    {error?.message}
                                </div>
                            </label>
                        )}
                    </div>
                )}
            />
        );
    }
);

InputPassword.displayName = "InputPassword";

export default InputPassword;