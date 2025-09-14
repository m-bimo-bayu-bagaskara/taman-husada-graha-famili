"use client";

import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Microscope,
    ArrowLeft,
    AlertCircle,
    CheckCircle,
    X,
    Save,
    FlaskConical,
    FileText,
    Edit3,
} from "lucide-react";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { CreatableInput, TextAreaInput } from "@/Components/Input";
import { Button } from "@/Components/Button";
import { Form, FormSection } from "@/Components/Form";
import { LoadingState } from "@/Components/State";
import { PharmacologyType, Plant, PharmacologyAspect } from "@/types";
import { motion } from "framer-motion";
import { toast } from "sonner";

// Schema validasi yang sama dengan Create
const pharmacologySchema = z.object({
    pharmacology_type_id: z.union([z.number(), z.string()]).refine(
        (value) => {
            if (typeof value === "number") return value > 0;
            if (typeof value === "string") return value.trim().length > 0;
            return false;
        },
        {
            message: "Jenis farmakologi wajib dipilih atau dibuat",
        }
    ),
    description: z.string().optional(),
});

type PharmacologyFormValues = z.infer<typeof pharmacologySchema>;

interface PharmacologyEditProps {
    plant: Plant;
    pharmacologyTypes: PharmacologyType[];
    pharmacology_aspect: PharmacologyAspect;
    errors?: Record<string, string>;
}

export default function PharmacologyAspectEdit({
    plant,
    pharmacologyTypes,
    pharmacology_aspect,
    errors = {},
}: PharmacologyEditProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);

    // Transform pharmacology types untuk options
    const pharmacologyTypeOptions = pharmacologyTypes.map((type) => ({
        value: type.id,
        label: type.name,
    }));

    const { control, handleSubmit, setError, reset, watch } =
        useForm<PharmacologyFormValues>({
            resolver: zodResolver(pharmacologySchema),
            defaultValues: {
                pharmacology_type_id:
                    pharmacology_aspect.pharmacology_type_id || undefined,
                description: pharmacology_aspect.description || "",
            },
        });

    const watchedPharmacologyType = watch("pharmacology_type_id");

    const selectedPharmacologyType =
        typeof watchedPharmacologyType === "number"
            ? pharmacologyTypes.find(
                  (type) => type.id === watchedPharmacologyType
              )
            : null;

    // Proses error dari server jika ada
    React.useEffect(() => {
        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([key, value]) => {
                setError(key as keyof PharmacologyFormValues, {
                    type: "server",
                    message: value,
                });
            });
        }
    }, [errors, setError]);

    // Handle submit form untuk update
    const onSubmit: SubmitHandler<PharmacologyFormValues> = (data) => {
        setIsSubmitting(true);
        setIsSuccess(false);
        setIsError(false);

        // Pisahkan data untuk existing dan new pharmacology type
        const formData = new FormData();

        if (typeof data.pharmacology_type_id === "number") {
            // Existing pharmacology type
            formData.append(
                "pharmacology_type_id",
                String(data.pharmacology_type_id)
            );
        } else if (typeof data.pharmacology_type_id === "string") {
            // New pharmacology type
            formData.append("new_pharmacology_type", data.pharmacology_type_id);
        }

        if (data.description) {
            formData.append("description", data.description);
        } else {
            formData.append("description", "");
        }

        // Method spoofing for PUT request
        formData.append("_method", "PUT");

        router.post(
            route("plants.pharmacology-aspects.update", [
                plant.id,
                pharmacology_aspect.id,
            ]),
            formData,
            {
                onSuccess: () => {
                    setIsSubmitting(false);
                    setIsSuccess(true);
                    toast.success("Aspek farmakologi berhasil diperbarui!");
                    setTimeout(() => {
                        router.visit(route("plants.show", plant.id));
                    }, 2000);
                },
                onError: (formErrors) => {
                    setIsSubmitting(false);
                    setIsError(true);
                    toast.error(
                        "Gagal memperbarui aspek farmakologi. Silakan periksa form."
                    );

                    Object.entries(formErrors).forEach(([key, value]) => {
                        setError(key as keyof PharmacologyFormValues, {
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
                <div className="py-8 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <LoadingState
                            title="Memperbarui aspek farmakologi..."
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
            <Head title={`Edit Aspek Farmakologi untuk ${plant.name}`} />

            <div className="py-8 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/30 min-h-screen">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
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
                            { label: "Edit Aspek Farmakologi" },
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
                                title="Edit Aspek Farmakologi"
                                description={`Perbarui informasi farmakologi untuk tanaman ${plant.name}.`}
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
                            <div className="bg-white rounded-xl border border-emerald-100 p-6 shadow-sm">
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
                                            Mengedit aspek farmakologi:{" "}
                                            {
                                                pharmacology_aspect
                                                    .pharmacology_type?.name
                                            }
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
                                            Aspek farmakologi berhasil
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
                            {/* Pharmacology Type Selection */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Jenis Farmakologi"
                                    description="Ubah jenis aspek farmakologi atau buat yang baru"
                                    icon={
                                        <Microscope className="w-5 h-5 text-blue-500" />
                                    }
                                    variant="elevated"
                                    required
                                    badge={
                                        watchedPharmacologyType
                                            ? "✓"
                                            : undefined
                                    }
                                >
                                    <Controller
                                        name="pharmacology_type_id"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <CreatableInput
                                                name="pharmacology_type_id"
                                                label="Jenis Farmakologi"
                                                placeholder="Ketik atau pilih jenis farmakologi..."
                                                options={
                                                    pharmacologyTypeOptions
                                                }
                                                value={field.value}
                                                onChange={field.onChange}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                required
                                                size="md"
                                                hint="💡 Pilih dari daftar yang ada atau ketik nama baru untuk membuat jenis farmakologi baru"
                                            />
                                        )}
                                    />

                                    {/* Display selected pharmacology type description */}
                                    {selectedPharmacologyType?.description && (
                                        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                            <div className="flex items-start space-x-3">
                                                <div className="flex-shrink-0">
                                                    <FileText className="w-5 h-5 text-blue-500 mt-0.5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-blue-900 mb-1">
                                                        Tentang{" "}
                                                        {
                                                            selectedPharmacologyType.name
                                                        }
                                                    </h4>
                                                    <p className="text-sm text-blue-700">
                                                        {
                                                            selectedPharmacologyType.description
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Show info for new pharmacology type */}
                                    {typeof watchedPharmacologyType ===
                                        "string" &&
                                        watchedPharmacologyType.trim() && (
                                            <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                                                <div className="flex items-start space-x-3">
                                                    <div className="flex-shrink-0">
                                                        <FlaskConical className="w-5 h-5 text-emerald-500 mt-0.5" />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm font-medium text-emerald-900 mb-1">
                                                            Jenis Farmakologi
                                                            Baru
                                                        </h4>
                                                        <p className="text-sm text-emerald-700">
                                                            Akan dibuat jenis
                                                            farmakologi baru:{" "}
                                                            <strong>
                                                                "
                                                                {
                                                                    watchedPharmacologyType
                                                                }
                                                                "
                                                            </strong>
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                    {/* Show current pharmacology type info */}
                                    {pharmacology_aspect.pharmacology_type && (
                                        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                                            <div className="flex items-start space-x-3">
                                                <div className="flex-shrink-0">
                                                    <Edit3 className="w-5 h-5 text-amber-500 mt-0.5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-amber-900 mb-1">
                                                        Jenis Saat Ini
                                                    </h4>
                                                    <p className="text-sm text-amber-700">
                                                        {
                                                            pharmacology_aspect
                                                                .pharmacology_type
                                                                .name
                                                        }
                                                        {pharmacology_aspect
                                                            .pharmacology_type
                                                            .description && (
                                                            <span className="block mt-1 italic">
                                                                {
                                                                    pharmacology_aspect
                                                                        .pharmacology_type
                                                                        .description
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

                            {/* Description Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Deskripsi"
                                    description="Perbarui informasi detail mengenai aspek farmakologi"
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
                                                label="Deskripsi Detail"
                                                placeholder="Jelaskan secara detail mengenai aspek farmakologi ini..."
                                                rows={6}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                size="md"
                                                hint="Berikan informasi yang komprehensif dan akurat mengenai aspek farmakologi tanaman ini"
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
                                                : "Perbarui Aspek Farmakologi"}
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
