"use client";

import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Puzzle,
    ArrowLeft,
    AlertCircle,
    CheckCircle,
    X,
    Save,
    Leaf,
    FileText,
    Edit3,
} from "lucide-react";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { TextInput, TextAreaInput } from "@/Components/Input";
import { Button } from "@/Components/Button";
import { Form, FormSection } from "@/Components/Form";
import { LoadingState } from "@/Components/State";
import { Plant, PartUsed } from "@/types";
import { motion } from "framer-motion";
import { toast } from "sonner";

// Schema validasi untuk part used (sama dengan Create)
const partUsedSchema = z.object({
    part: z
        .string()
        .min(1, "Bagian tanaman wajib diisi")
        .max(255, "Bagian tanaman maksimal 255 karakter"),
    usage: z.string().optional(),
});

type PartUsedFormValues = z.infer<typeof partUsedSchema>;

interface PartUsedEditProps {
    plant: Plant;
    part_used: PartUsed;
    errors?: Record<string, string>;
}

export default function PartUsedEdit({
    plant,
    part_used,
    errors = {},
}: PartUsedEditProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);

    const { control, handleSubmit, setError, reset, watch } =
        useForm<PartUsedFormValues>({
            resolver: zodResolver(partUsedSchema),
            defaultValues: {
                part: part_used.part || "",
                usage: part_used.usage || "",
            },
        });

    const watchedPart = watch("part");

    // Proses error dari server jika ada
    React.useEffect(() => {
        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([key, value]) => {
                setError(key as keyof PartUsedFormValues, {
                    type: "server",
                    message: value,
                });
            });
        }
    }, [errors, setError]);

    // Handle submit form untuk update
    const onSubmit: SubmitHandler<PartUsedFormValues> = (data) => {
        setIsSubmitting(true);
        setIsSuccess(false);
        setIsError(false);

        const formData = new FormData();
        formData.append("part", data.part);

        if (data.usage) {
            formData.append("usage", data.usage);
        } else {
            formData.append("usage", "");
        }

        // Method spoofing for PUT request
        formData.append("_method", "PUT");

        router.post(
            route("plants.part-useds.update", [plant.id, part_used.id]),
            formData,
            {
                onSuccess: () => {
                    setIsSubmitting(false);
                    setIsSuccess(true);
                    toast.success(
                        "Bagian yang dimanfaatkan berhasil diperbarui!"
                    );
                    setTimeout(() => {
                        router.visit(route("plants.show", plant.id));
                    }, 2000);
                },
                onError: (formErrors) => {
                    setIsSubmitting(false);
                    setIsError(true);
                    toast.error(
                        "Gagal memperbarui bagian yang dimanfaatkan. Silakan periksa form."
                    );

                    Object.entries(formErrors).forEach(([key, value]) => {
                        setError(key as keyof PartUsedFormValues, {
                            type: "server",
                            message: value as string,
                        });
                    });

                    const firstError = document.querySelector(".text-red-600");
                    firstError?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                    });
                },
                onFinish: () => {
                    setIsSubmitting(false);
                },
                forceFormData: true,
            }
        );
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.6,
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    if (isSubmitting) {
        return (
            <AuthenticatedLayout>
                <div className="py-8 bg-gradient-to-br from-lime-50/50 via-white to-emerald-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <LoadingState
                            title="Memperbarui bagian yang dimanfaatkan..."
                            description="Mohon tunggu, data sedang diproses"
                            size="lg"
                        />
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Bagian Dimanfaatkan untuk ${plant.name}`} />

            <div className="py-8 bg-gradient-to-br from-lime-50/50 via-white to-emerald-50/30 min-h-screen">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Plants Management",
                                href: route("plants.index"),
                            },
                            {
                                label: plant.name,
                                href: route("plants.show", plant.id),
                            },
                            { label: "Edit Bagian Dimanfaatkan" },
                        ]}
                    />

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="space-y-6"
                    >
                        {/* Page Header */}
                        <motion.div variants={itemVariants}>
                            <Header
                                title="Edit Bagian Dimanfaatkan"
                                description={`Perbarui informasi bagian tanaman yang dapat dimanfaatkan untuk ${plant.name}.`}
                                icon={<Edit3 className="w-full h-full" />}
                                actions={[
                                    {
                                        label: `Kembali ke ${plant.name}`,
                                        href: route("plants.show", plant.id),
                                        variant: "secondary",
                                        icon: <ArrowLeft className="w-4 h-4" />,
                                    },
                                ]}
                            />
                        </motion.div>

                        {/* Plant Info Card */}
                        <motion.div variants={itemVariants}>
                            <div className="bg-white rounded-xl border border-lime-100 p-6 shadow-sm">
                                <div className="flex items-center space-x-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center">
                                            <Edit3 className="w-6 h-6 text-amber-600" />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            {plant.name}
                                        </h3>
                                        {plant.scientific_name && (
                                            <p className="text-sm text-gray-500 italic">
                                                {plant.scientific_name}
                                            </p>
                                        )}
                                        <p className="text-sm text-amber-600 mt-1">
                                            Mengedit bagian yang dimanfaatkan:{" "}
                                            {part_used.part}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Success Message */}
                        {isSuccess && (
                            <motion.div
                                variants={itemVariants}
                                className="mb-8 rounded-xl bg-emerald-50 border border-emerald-100 p-5 animate-fade-in"
                            >
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 bg-emerald-100 rounded-full p-2">
                                        <CheckCircle className="h-6 w-6 text-emerald-600" />
                                    </div>
                                    <div className="ml-4 flex-1">
                                        <h3 className="text-lg font-medium text-emerald-800">
                                            Berhasil!
                                        </h3>
                                        <div className="mt-1 text-emerald-700">
                                            Bagian yang dimanfaatkan berhasil
                                            diperbarui. Anda akan diarahkan
                                            kembali.
                                        </div>
                                    </div>
                                    <button
                                        className="text-emerald-500 hover:text-emerald-700"
                                        onClick={() => setIsSuccess(false)}
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Error Message */}
                        {isError && (
                            <motion.div
                                variants={itemVariants}
                                className="mb-8 rounded-xl bg-red-50 border border-red-100 p-5 animate-fade-in"
                            >
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 bg-red-100 rounded-full p-2">
                                        <AlertCircle className="h-6 w-6 text-red-600" />
                                    </div>
                                    <div className="ml-4 flex-1">
                                        <h3 className="text-lg font-medium text-red-800">
                                            Gagal Memperbarui
                                        </h3>
                                        <div className="mt-1 text-red-700">
                                            Mohon periksa kembali isian form
                                            Anda.
                                        </div>
                                    </div>
                                    <button
                                        className="text-red-500 hover:text-red-700"
                                        onClick={() => setIsError(false)}
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        <Form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-8"
                        >
                            {/* Part Selection */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Bagian Tanaman"
                                    description="Ubah bagian tanaman yang dapat dimanfaatkan"
                                    icon={
                                        <Puzzle className="w-5 h-5 text-lime-600" />
                                    }
                                    variant="elevated"
                                    required
                                    badge={
                                        watchedPart?.trim() ? "✓" : undefined
                                    }
                                >
                                    <Controller
                                        name="part"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextInput
                                                {...field}
                                                label="Nama Bagian Tanaman"
                                                placeholder="Contoh: Daun, Batang, Akar, Buah, Bunga, Biji, dll."
                                                error={
                                                    fieldState.error?.message
                                                }
                                                required
                                                size="md"
                                                hint="💡 Sebutkan bagian spesifik dari tanaman yang dapat dimanfaatkan"
                                            />
                                        )}
                                    />

                                    {/* Info for common plant parts */}
                                    {watchedPart?.trim() && (
                                        <div className="mt-4 p-4 bg-lime-50 border border-lime-200 rounded-lg">
                                            <div className="flex items-start space-x-3">
                                                <div className="flex-shrink-0">
                                                    <Leaf className="w-5 h-5 text-lime-600 mt-0.5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-lime-900 mb-1">
                                                        Bagian yang Dipilih:{" "}
                                                        {watchedPart}
                                                    </h4>
                                                    <p className="text-sm text-lime-700">
                                                        Pastikan bagian ini
                                                        memang dapat
                                                        dimanfaatkan dan aman
                                                        untuk digunakan.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Show current part info */}
                                    {part_used.part && (
                                        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                                            <div className="flex items-start space-x-3">
                                                <div className="flex-shrink-0">
                                                    <Edit3 className="w-5 h-5 text-amber-500 mt-0.5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-amber-900 mb-1">
                                                        Bagian Saat Ini
                                                    </h4>
                                                    <p className="text-sm text-amber-700">
                                                        {part_used.part}
                                                        {part_used.usage && (
                                                            <span className="block mt-1 italic">
                                                                Penggunaan:{" "}
                                                                {
                                                                    part_used.usage
                                                                }
                                                            </span>
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </FormSection>
                            </motion.div>

                            {/* Usage Description Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Cara Pemanfaatan"
                                    description="Perbarui informasi cara memanfaatkan bagian tanaman ini"
                                    icon={
                                        <FileText className="w-5 h-5 text-purple-500" />
                                    }
                                    variant="outlined"
                                >
                                    <Controller
                                        name="usage"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextAreaInput
                                                {...field}
                                                label="Deskripsi Cara Pemanfaatan"
                                                placeholder="Jelaskan secara detail cara memanfaatkan bagian tanaman ini, seperti cara pengolahan, dosis, metode konsumsi, dll."
                                                rows={6}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                size="md"
                                                hint="Berikan informasi yang lengkap dan akurat mengenai cara pemanfaatan bagian tanaman ini"
                                            />
                                        )}
                                    />
                                </FormSection>
                            </motion.div>

                            {/* Submit Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    variant="elevated"
                                    className="sticky bottom-4 z-10"
                                >
                                    <div className="flex flex-col sm:flex-row gap-4 justify-end">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() =>
                                                router.visit(
                                                    route(
                                                        "plants.show",
                                                        plant.id
                                                    )
                                                )
                                            }
                                            className="order-2 sm:order-1"
                                            leftIcon={
                                                <ArrowLeft className="w-4 h-4" />
                                            }
                                        >
                                            Batal
                                        </Button>

                                        <Button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="order-1 sm:order-2"
                                            leftIcon={
                                                isSubmitting ? (
                                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                ) : (
                                                    <Save className="w-4 h-4" />
                                                )
                                            }
                                        >
                                            {isSubmitting
                                                ? "Memperbarui..."
                                                : "Perbarui Bagian Dimanfaatkan"}
                                        </Button>
                                    </div>
                                </FormSection>
                            </motion.div>
                        </Form>
                    </motion.div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
