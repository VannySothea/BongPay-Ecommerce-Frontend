import { DialogTitle } from "@radix-ui/react-dialog";
import { Dialog, DialogContent, DialogFooter, DialogHeader } from "./dialog";
import { Button } from "../button";

interface ConfirmationModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: string;
    message?: string;
    onConfirm: () => void;
    confirmText?: string;
    cancelText?: string;
}


export default function ConfirmationModal({
    open,
    onOpenChange,
    title,
    message,
    onConfirm,
    confirmText = "Confirm",
    cancelText = "Cancel",
}: ConfirmationModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md">
            <DialogHeader>
                <DialogTitle>{title}</DialogTitle>
            </DialogHeader>
            <p>{message}</p>
            <DialogFooter>
                <Button onClick={() => onOpenChange(false)}>{cancelText}</Button>
                <Button onClick={onConfirm}>{confirmText}</Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
  );
}