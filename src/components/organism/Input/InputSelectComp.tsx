/* eslint-disable @typescript-eslint/no-explicit-any */
import { Controller, useFormContext } from "react-hook-form"
import { useInView } from 'react-intersection-observer';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { useEffect } from "react";
interface SelectOption {
  label: string
  value: string
}

interface InputSelectCompProps {
  name: string
  className?: string
  placeholder?: string
  items?: SelectOption[]
  label?: string
  required?: boolean
  isViewOnly?: boolean
  disabled?: boolean
  [key: string]: any
}

export function InputSelectComp({
  name,
  className = "",
  placeholder = "Select...",
  items = [],
  label = "",
  required = false,
  isViewOnly = false,
  disabled = false,
  hasMore = false,
  loading = false,
  fetchNextPage,
  ...props
}: InputSelectCompProps) {
  const { ref, inView } = useInView({
    threshold: 0,
  });
  const { control } = useFormContext()
  
  useEffect(() => {
    if (inView && hasMore) {
      fetchNextPage()
    }
  }, [inView]);

  return (
    <Controller
      name={name}
      control={control}
      render={({
        field: { value, onChange, onBlur },
        fieldState: { invalid, error }
      }) => {
        // Find the display label for the current value
        const displayValue = items.find(item => item.value === value)?.label || value

        return (
          <div className='space-y-1'>
            {label && (
              <Label htmlFor={name}>
                {label}
                {required && <span className='text-[#F04438]'>*</span>}
              </Label>
            )}
            
            {isViewOnly ? (
              <div className="flex min-h-9 items-center">
                <span className="text-sm text-foreground">
                  {displayValue || "-"}
                </span>
              </div>
            ) : (
              <>
                <Select
                  value={value || ""}
                  onValueChange={(newValue) => {
                    onChange(newValue)
                  }}
                  disabled={disabled}
                >
                  <SelectTrigger 
                    id={name}
                    className={cn("w-full", className)}
                    onBlur={onBlur}
                    {...props}
                  >
                    <SelectValue placeholder={placeholder}>
                      {value ? displayValue : placeholder}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="max-h-60!" position="popper">
                    {items && items.length > 0 ? (
                      items.map((item, index) => (
                        <SelectItem 
                          key={`${item.value}-${index}`} 
                          value={item.value}
                        >
                          {item.label}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="flex w-full justify-center items-center py-4">
                        <span className="text-sm text-muted-foreground">
                          No options available
                        </span>
                      </div>
                    )}
                    {hasMore && (
                      <div ref={ref} className="p-1 flex justify-center text-xs text-gray-400">
                        {loading ? 'Loading more...' : 'Scroll for more'}
                      </div>
                    )}
                  </SelectContent>
                </Select>

                {invalid && error && (
                  <p className="text-xs text-[#F04438] mt-1">
                    {error.message}
                  </p>
                )}
              </>
            )}
          </div>
        )
      }}
    />
  )
}