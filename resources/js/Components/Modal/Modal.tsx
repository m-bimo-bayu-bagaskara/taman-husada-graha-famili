import React from "react";
import { Loader2, Plus, Save, Trash2, AlertTriangle, Edit } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/Components/ui/dialog";
import { Button } from "@/Components/ui/button";
import { ModalProps } from "./types";
import { cn } from "@/lib/utils";

const getModalAppearance = (type: ModalProps["type"]) => {
    switch (type) {
        case "create":
            return {
                Icon: Plus,
                iconColor: "text-emerald-600",
                bgColor: "bg-emerald-100",
                title: "Tambah Data Baru",
            };
        case "edit":
            return {
                Icon: Edit, // Menggunakan ikon Edit untuk konsistensi
                iconColor: "text-emerald-600",
                bgColor: "bg-emerald-100",
                title: "Edit Data",
            };
        case "delete":
            return {
                Icon: Trash2,
                iconColor: "text-red-600",
                bgColor: "bg-red-100",
                title: "Konfirmasi Penghapusan",
            };
        default:
            return {
                Icon: AlertTriangle,
                iconColor: "text-gray-600",
                bgColor: "bg-gray-100",
                title: "Konfirmasi",
            };
    }
};

const Modal: React.FC<ModalProps> = ({
    isOpen,
    onClose,
    type,
    title,
    description,
    children,
    onSubmit,
    isSubmitting = false,
    error = "",
    itemName = "",
}) => {
    const handleClose = () => {
        if (!isSubmitting) {
            onClose();
        }
    };

    const {
        Icon,
        iconColor,
        bgColor,
        title: defaultTitle,
    } = getModalAppearance(type);

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md bg-stone-50 border-emerald-900/10">
                <DialogHeader className="items-center text-center space-y-4">
                    {/* Lingkaran Ikon yang Modern */}
                    <div
                        className={cn(
                            "w-16 h-16 rounded-full flex items-center justify-center",
                            bgColor
                        )}
                    >
                        <Icon className={cn("w-8 h-8", iconColor)} />
                    </div>
                    <DialogTitle className="text-2xl font-semibold text-slate-800">
                        {title || defaultTitle}
                    </DialogTitle>
                    {description && (
                        <DialogDescription className="text-slate-500">
                            {description}
                        </DialogDescription>
                    )}
                </DialogHeader>

                {/* Konten Utama */}
                <div className="py-4">
                    {type === "delete" ? (
                        <div className="p-4 bg-amber-50 text-amber-900 rounded-lg border border-amber-200 text-center">
                            <p>
                                Anda yakin ingin menghapus{" "}
                                <strong className="font-semibold">
                                    {itemName}
                                </strong>
                                ?
                                <br />
                                Tindakan ini tidak dapat dibatalkan.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">{children}</div>
                    )}

                    {error && (
                        <div className="mt-3 flex items-center gap-2 text-sm text-red-600 bg-red-50 p-2 rounded-md">
                            <AlertTriangle className="h-4 w-4" />
                            <span>{error}</span>
                        </div>
                    )}
                </div>

                {/* Footer dengan pemisah visual */}
                <DialogFooter className="pt-6 mt-6 border-t border-slate-200 sm:justify-between">
                    <Button
                        variant="ghost"
                        onClick={handleClose}
                        disabled={isSubmitting}
                        className="text-slate-600 hover:text-slate-900"
                    >
                        Batal
                    </Button>

                    {type === "delete" ? (
                        <Button
                            variant="destructive"
                            onClick={onSubmit}
                            disabled={isSubmitting}
                            className="gap-2"
                        >
                            {isSubmitting ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Trash2 className="h-4 w-4" />
                            )}
                            {isSubmitting ? "Menghapus..." : "Ya, Hapus"}
                        </Button>
                    ) : (
                        <Button
                            onClick={onSubmit}
                            disabled={isSubmitting}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
                        >
                            {isSubmitting ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : type === "create" ? (
                                <Plus className="h-4 w-4" />
                            ) : (
                                <Save className="h-4 w-4" />
                            )}
                            {isSubmitting
                                ? "Menyimpan..."
                                : type === "create"
                                ? "Simpan Data"
                                : "Simpan Perubahan"}
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default Modal;
