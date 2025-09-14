"use client";

import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Heart,
    ArrowLeft,
    AlertCircle,
    CheckCircle,
    X,
    Save,
    Stethoscope,
    FileText,
    AlertTriangle,
    Pill,
    Edit3,
    Calendar,
} from "lucide-react";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { TextInput, TextAreaInput } from "@/Components/Input";
import { Button } from "@/Components/Button";
import { Form, FormSection } from "@/Components/Form";
import { LoadingState } from "@/Components/State";
import { Plant, MedicalUse } from "@/types";
import { motion } from "framer-motion";
import { toast } from "sonner";

// Schema validasi untuk medical use
const medicalUseSchema = z.object({
    name: z
        .string()
        .min(1, "Nama manfaat medis wajib diisi")
        .max(255, "Nama manfaat medis maksimal 255 karakter"),
    description: z.string().optional(),
});

type MedicalUseFormValues = z.infer<typeof medicalUseSchema>;

interface MedicalUseEditProps {
    plant: Plant;
    medicalUse: MedicalUse;
    errors?: Record<string, string>;
}

export default function MedicalUseEdit({
    plant,
    medicalUse,
    errors = {},
}: MedicalUseEditProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);

    const { control, handleSubmit, setError, reset, watch } =
        useForm<MedicalUseFormValues>({
            resolver: zodResolver(medicalUseSchema),
            defaultValues: {
                name: medicalUse.name || "",
                description: medicalUse.description || "",
            },
        });

    const watchedName = watch("name");

    // Proses error dari server jika ada
    React.useEffect(() => {
        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([key, value]) => {
                setError(key as keyof MedicalUseFormValues, {
                    type: "server",
                    message: value,
                });
            });
        }
    }, [errors, setError]);

    // Handle submit form
    const onSubmit: SubmitHandler<MedicalUseFormValues> = (data) => {
        setIsSubmitting(true);
        setIsSuccess(false);
        setIsError(false);

        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("_method", "PUT");

        if (data.description) {
            formData.append("description", data.description);
        } else {
            formData.append("description", "");
        }

        router.post(
            route("plants.medical-uses.update", [plant.id, medicalUse.id]),
            formData,
            {
                onSuccess: () => {
                    setIsSubmitting(false);
                    setIsSuccess(true);
                    toast.success("Manfaat medis berhasil diperbarui!");
                    setTimeout(() => {
                        router.visit(route("plants.show", plant.id));
                    }, 2000);
                },
                onError: (formErrors) => {
                    setIsSubmitting(false);
                    setIsError(true);
                    toast.error(
                        "Gagal memperbarui manfaat medis. Silakan periksa form."
                    );

                    Object.entries(formErrors).forEach(([key, value]) => {
                        setError(key as keyof MedicalUseFormValues, {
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
                <div className="py-8 bg-gradient-to-br from-red-50/50 via-white to-pink-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <LoadingState
                            title="Memperbarui manfaat medis..."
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
            <Head
                title={`Edit Manfaat Medis: ${medicalUse.name} - ${plant.name}`}
            />

            <div className="py-8 bg-gradient-to-br from-red-50/50 via-white to-pink-50/30 min-h-screen">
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
                            { label: "Edit Manfaat Medis" },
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
                                title="Edit Manfaat Medis"
                                description={`Perbarui informasi khasiat dan manfaat medis "${medicalUse.name}" untuk ${plant.name}.`}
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

                        {/* Plant & Medical Use Info Card */}
                        <motion.div variants={itemVariants}>
                            <div className="bg-white rounded-xl border border-red-100 p-6 shadow-sm">
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-pink-100 rounded-xl flex items-center justify-center">
                                            <Stethoscope className="w-6 h-6 text-red-600" />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {plant.name}
                                                </h3>
                                                {plant.scientific_name && (
                                                    <p className="text-sm text-gray-500 italic">
                                                        {plant.scientific_name}
                                                    </p>
                                                )}
                                                <div className="mt-2 flex items-center space-x-2">
                                                    <Heart className="w-4 h-4 text-red-500" />
                                                    <span className="text-sm font-medium text-red-600">
                                                        Mengedit:{" "}
                                                        {medicalUse.name}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Medical Use Metadata */}
                                            <div className="bg-red-50 rounded-lg p-3 border border-red-100">
                                                <div className="text-xs text-red-600 space-y-1">
                                                    {medicalUse.created_at && (
                                                        <div className="flex items-center gap-1">
                                                            <Calendar className="w-3 h-3" />
                                                            <span>Dibuat:</span>
                                                            <time
                                                                dateTime={
                                                                    medicalUse.created_at
                                                                }
                                                            >
                                                                {new Date(
                                                                    medicalUse.created_at
                                                                ).toLocaleDateString(
                                                                    "id-ID",
                                                                    {
                                                                        year: "numeric",
                                                                        month: "long",
                                                                        day: "numeric",
                                                                    }
                                                                )}
                                                            </time>
                                                        </div>
                                                    )}
                                                    {medicalUse.updated_at &&
                                                        medicalUse.updated_at !==
                                                            medicalUse.created_at && (
                                                            <div className="flex items-center gap-1">
                                                                <Edit3 className="w-3 h-3" />
                                                                <span>
                                                                    Diperbarui:
                                                                </span>
                                                                <time
                                                                    dateTime={
                                                                        medicalUse.updated_at
                                                                    }
                                                                >
                                                                    {new Date(
                                                                        medicalUse.updated_at
                                                                    ).toLocaleDateString(
                                                                        "id-ID",
                                                                        {
                                                                            year: "numeric",
                                                                            month: "long",
                                                                            day: "numeric",
                                                                        }
                                                                    )}
                                                                </time>
                                                            </div>
                                                        )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Medical Disclaimer */}
                        <motion.div variants={itemVariants}>
                            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 p-4 rounded-r-2xl shadow-sm">
                                <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                                    <div className="flex-shrink-0">
                                        <AlertTriangle
                                            className="h-5 w-5 text-amber-600"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-amber-800 mb-1">
                                            Penting untuk Diperhatikan
                                        </h4>
                                        <p className="text-sm text-amber-700 leading-relaxed">
                                            Informasi manfaat medis ini bersifat
                                            edukatif dan tidak menggantikan
                                            konsultasi medis profesional. Selalu
                                            konsultasikan dengan ahli kesehatan
                                            sebelum menggunakan tanaman untuk
                                            tujuan medis.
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
                                            Berhasil Diperbarui!
                                        </h3>
                                        <div className="mt-1 text-emerald-700">
                                            Manfaat medis berhasil diperbarui.
                                            Anda akan diarahkan kembali.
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
                            {/* Medical Use Name Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Nama Manfaat Medis"
                                    description="Perbarui nama penyakit atau kondisi kesehatan yang dapat diatasi"
                                    icon={
                                        <Heart className="w-5 h-5 text-red-600" />
                                    }
                                    variant="elevated"
                                    required
                                    badge={
                                        watchedName?.trim() ? "✓" : undefined
                                    }
                                >
                                    <Controller
                                        name="name"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextInput
                                                {...field}
                                                label="Nama Penyakit / Kondisi Kesehatan"
                                                placeholder="Contoh: Demam, Batuk, Flu, Diabetes, Hipertensi, dll."
                                                error={
                                                    fieldState.error?.message
                                                }
                                                required
                                                size="md"
                                                hint="💡 Sebutkan nama penyakit atau kondisi kesehatan yang dapat diatasi dengan tanaman ini"
                                            />
                                        )}
                                    />

                                    {/* Info for medical condition */}
                                    {watchedName?.trim() && (
                                        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                                            <div className="flex items-start space-x-3">
                                                <div className="flex-shrink-0">
                                                    <Pill className="w-5 h-5 text-red-600 mt-0.5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-red-900 mb-1">
                                                        Manfaat untuk:{" "}
                                                        {watchedName}
                                                    </h4>
                                                    <p className="text-sm text-red-700">
                                                        Pastikan informasi ini
                                                        akurat dan berdasarkan
                                                        penelitian atau
                                                        penggunaan tradisional
                                                        yang terpercaya.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </FormSection>
                            </motion.div>

                            {/* Description Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Deskripsi Manfaat"
                                    description="Perbarui penjelasan detail bagaimana tanaman ini membantu mengatasi kondisi tersebut"
                                    icon={
                                        <FileText className="w-5 h-5 text-purple-500" />
                                    }
                                    variant="outlined"
                                >
                                    <Controller
                                        name="description"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextAreaInput
                                                {...field}
                                                label="Deskripsi Detail Manfaat"
                                                placeholder="Jelaskan secara detail bagaimana tanaman ini membantu mengatasi kondisi kesehatan, cara kerja, dan manfaat yang dapat diperoleh..."
                                                rows={6}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                size="md"
                                                hint="Berikan informasi yang lengkap dan akurat mengenai khasiat medis tanaman ini"
                                            />
                                        )}
                                    />

                                    {/* Additional medical disclaimer */}
                                    <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                                        <div className="flex items-start space-x-2">
                                            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                                            <p className="text-xs text-amber-700 leading-relaxed">
                                                <strong>Catatan:</strong>{" "}
                                                Informasi ini hanya untuk tujuan
                                                edukatif. Konsultasikan dengan
                                                tenaga medis profesional sebelum
                                                menggunakan tanaman ini sebagai
                                                pengobatan.
                                            </p>
                                        </div>
                                    </div>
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
                                            variant="danger"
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
                                                : "Perbarui Manfaat Medis"}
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
