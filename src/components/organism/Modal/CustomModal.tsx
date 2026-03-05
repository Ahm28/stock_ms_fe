/* eslint-disable @typescript-eslint/no-explicit-any */
import { AlertTriangle, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type IconType = "trash" | "warning" | "none";
type VariantType = "destructive" | "warning" | "primary"; 

export interface CustomModalProps {
    isOpen: boolean;
    title?: string;
    description?: string;
    className?: string;
    onClose: () => void;
    
    icon?: IconType;
    variant?: VariantType; 
    
    onConfirm?: () => void; 
    confirmText?: string;
    cancelText?: string;
    isOperationInProgress?: boolean; 
    
    children?: React.ReactNode;
}

export const CustomModal = ({
    isOpen = false,
    title = "Confirm",
    description = "Are you sure?",
    onClose, 
    onConfirm, 
    confirmText = "Confrim",
    cancelText = "Cancel",
    icon = "none",
    variant = "primary",
    isOperationInProgress = false,
    children,
    ...props
}: CustomModalProps) => {

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            onClose();
        }
    }

    const getIconComponent = (iconName: IconType, currentVariant: VariantType) => {
        if (iconName === "none") return null
        
        const iconProps = {
            className: currentVariant === "destructive" ? "text-destructive" : "text-amber-500",
            size: 20
        }
    
        switch (iconName) {
            case "warning":
                return <AlertTriangle {...iconProps} />
            case "trash":
            default:
                return <Trash2 {...iconProps} />
        }
    }
    
    const modalIcon = getIconComponent(icon, variant);

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange} {...props}>
            <DialogContent className={cn("max-w-80 md:max-w-lg lg:max-w-3xl max-h-[85vh] flex flex-col overflow-hidden p-0", props.className)}>
                <DialogHeader className="space-y-3 px-6 pt-6 pb-4 border-b">
                    <div className="flex items-start gap-3">
                        {modalIcon && (
                            <div className="shrink-0 mt-1">
                                {modalIcon}
                            </div>
                        )}
                        <div className="flex-1 space-y-2">
                            <DialogTitle className="text-left leading-tight">
                                {title}
                            </DialogTitle>
                            <DialogDescription className="text-left">
                                {description}
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>
                {children}
                {onConfirm && (
                    <DialogFooter className="sticky bottom-0 bg-white/80 supports-backdrop-filter:bg-white/60 backdrop-blur border-t px-6 py-4 flex-col-reverse md:flex-row gap-2 md:gap-3">
                        <Button 
                            variant="outline" 
                            onClick={onClose}
                            disabled={isOperationInProgress}
                            className="w-full sm:w-auto "
                        >
                            {cancelText}
                        </Button>
                        {onConfirm && (
                            <Button 
                                variant={'default'}
                                onClick={onConfirm}
                                disabled={isOperationInProgress}
                                className="w-full sm:w-auto min-w-[100px]"
                            >
                                {isOperationInProgress ? (
                                    <div className="flex items-center justify-center gap-2">
                                        {/* Icon Loading */}
                                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                        <span>Process...</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center gap-2">
                                        {icon === "trash" && <Trash2 size={16} />} 
                                        {confirmText}
                                    </div>
                                )}
                            </Button>
                        )}
                    </DialogFooter>
                )}
            </DialogContent>
        </Dialog>
    )
}