"use client";
import { ReactNode } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocale } from "next-intl";

export interface CustomDialogProps {
  // Trigger
  trigger?: ReactNode;
  triggerAsChild?: boolean;

  // Dialog state
  open?: boolean;
  onOpenChange?: (open: boolean) => void;

  // Header
  title?: string;
  description?: string;
  hideHeader?: boolean;

  // Content
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  direction?: string;
  // Footer
  formId?: string;
  footerBtnClass?: string;
  showFooter?: boolean;
  footerClassName?: string;
  confirmText?: string;
  confirmingText?: string;
  cancelText?: string;
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
  hideCancel?: boolean;
  hideConfirm?: boolean;
  confirmVariant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  confirmDisabled?: boolean;
  isLoading?: boolean;

  // Custom footer
  customFooter?: ReactNode;

  // Size
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

const sizeClasses = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
  full: "sm:max-w-[95vw]",
};

export function CustomDialog({
  trigger,
  triggerAsChild = false,
  open,
  direction,
  onOpenChange,
  title,
  description,
  hideHeader = false,
  children,
  confirmingText,
  formId,
  className,
  contentClassName,
  showFooter = true,
  footerClassName,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  hideCancel = false,
  hideConfirm = false,
  confirmVariant = "default",
  confirmDisabled = false,
  isLoading = false,
  footerBtnClass,
  customFooter,
  size = "md",
}: CustomDialogProps) {
  const locale = useLocale();
  const handleConfirm = async () => {
    if (onConfirm) {
      await onConfirm();
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && (
        <DialogTrigger asChild={triggerAsChild}>{trigger}</DialogTrigger>
      )}

      <DialogContent
        className={cn("!shadow-card", sizeClasses[size], contentClassName)}
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        {!hideHeader && (title || description) && (
          <DialogHeader
            className={cn(
              "flex flex-col gap-3 border-b pb-4",
              locale === "ar" ? "!text-right" : "!text-left"
            )}
            dir={locale === "ar" ? "rtl" : "ltr"}
          >
            {title && (
              <DialogTitle className="text-2xl font-semibold dark:text-swipe-gray-100">
                {title}
              </DialogTitle>
            )}
            {description && (
              <DialogDescription className="text-base dark:text-swipe-gray-100">
                {description}
              </DialogDescription>
            )}
          </DialogHeader>
        )}

        <div className={cn("py-4", className)}>{children}</div>

        {showFooter && (
          <DialogFooter
            dir={direction}
            className={cn("flex items-center gap-4 ", footerClassName)}
          >
            {customFooter ? (
              customFooter
            ) : (
              <>
                {!hideConfirm && (
                  <Button
                    type={formId ? "submit" : "button"}
                    form={formId}
                    variant={confirmVariant}
                    onClick={!formId ? handleConfirm : undefined}
                    disabled={confirmDisabled || isLoading}
                    className={cn("flex-1", footerBtnClass)}
                  >
                    {isLoading ? confirmingText : confirmText}
                  </Button>
                )}
                {!hideCancel && (
                  <DialogClose asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={handleCancel}
                      disabled={isLoading}
                      className="py-[14.5px] rounded-xl bg-transparent flex-1"
                    >
                      {cancelText}
                    </Button>
                  </DialogClose>
                )}
              </>
            )}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
