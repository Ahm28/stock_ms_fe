
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { AlertTriangle, Trash2 } from "lucide-react"
import { useState } from "react"

export const DeleteConfirmModal = ({
  isOpen = false,
  title = "Are you sure?",
  description = "This action cannot be undone.",
  confirmText = "Delete",
  cancelText = "Cancel",
  onClose = () => {},
  onConfirm = () => {},
  loading = false,
  variant = "destructive", // "destructive" | "warning"
  icon = "trash", // "trash" | "warning" | "none"
  ...props
}) => {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleConfirm = async () => {
    if (loading || isDeleting) return
    
    setIsDeleting(true)
    try {
      await onConfirm()
    } catch (error) {
      console.error('Delete operation failed:', error)
    } finally {
      setIsDeleting(false)
    }
  }

  const handleOpenChange = (open: boolean) => {
    if (!open && !isDeleting && !loading) {
      onClose()
    }
  }

  const getIcon = () => {
    if (icon === "none") return null
    
    const iconProps = {
      className: variant === "destructive" ? "text-destructive" : "text-amber-500",
      size: 20
    }
    
    switch (icon) {
      case "warning":
        return <AlertTriangle {...iconProps} />
      case "trash":
      default:
        return <Trash2 {...iconProps} />
    }
  }

  const isOperationInProgress = loading || isDeleting

  return (
    <Dialog 
      open={isOpen} 
      onOpenChange={handleOpenChange}
      {...props}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="space-y-3">
          <div className="flex items-start gap-3">
            {getIcon() && (
              <div className="shrink-0 mt-1">
                {getIcon()}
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

        <DialogFooter className="flex-col-reverse sm:flex-row gap-2 sm:gap-3 mt-6">
          <Button 
            variant="outline" 
            onClick={onClose}
            disabled={isOperationInProgress}
            className="w-full sm:w-auto"
          >
            {cancelText}
          </Button>
          
          <Button 
            variant={variant as "destructive" | "link" | "default" | "outline" | "secondary" | "ghost" | undefined}
            onClick={handleConfirm}
            disabled={isOperationInProgress}
            className="w-full sm:w-auto min-w-[100px]"
          >
            {isOperationInProgress ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                <span>Menghapus...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Trash2 size={16} />
                <span>{confirmText}</span>
              </div>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}