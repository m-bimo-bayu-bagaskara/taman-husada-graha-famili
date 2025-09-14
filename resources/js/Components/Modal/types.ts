export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    type: "create" | "edit" | "delete";
    title: string;
    description?: string;
    children?: React.ReactNode;
    onSubmit: () => void;
    isSubmitting?: boolean;
    error?: string;
    itemName?: string;
}
