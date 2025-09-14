"use client";

import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    TreePine,
    ArrowLeft,
    AlertCircle,
    CheckCircle,
    X,
    Save,
    MapPin,
    FileText,
    Edit3,
} from "lucide-react";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { TextInput, TextAreaInput } from "@/Components/Input";
import { Button } from "@/Components/Button";
import { Form, FormSection } from "@/Components/Form";
import { LoadingState } from "@/Components/State";
import { Plant, Habitat } from "@/types";
import { motion } from "framer-motion";
import { toast } from "sonner";

// Schema validasi untuk habitat (sama dengan Create)
const habitatSchema = z.object({
    name: z
        .string()
        .min(1, "Nama habitat wajib diisi")
        .max(255, "Nama habitat maksimal 255 karakter"),
    description: z
        .string()
        .max(1000, "Deskripsi maksimal 1000 karakter")
        .optional(),
});

type HabitatFormValues = z.infer<typeof habitatSchema>;

interface HabitatEditProps {
    plant: Plant;
    habitat: Habitat;
    errors?: Record<string, string>;
}

export default function HabitatEdit({
    plant,
    habitat,
    errors = {},
}: HabitatEditProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);

    const { control, handleSubmit, setError, reset, watch } =
        useForm<HabitatFormValues>({
            resolver: zodResolver(habitatSchema),
            defaultValues: {
                name: habitat.name || "",
                description: habitat.description || "",
            },
        });

    const watchedName = watch("name");

    // Proses error dari server jika ada
    React.useEffect(() => {
        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([key, value]) => {
                setError(key as keyof HabitatFormValues, {
                    type: "server",
                    message: value,
                });
            });
        }
    }, [errors, setError]);

    // Handle submit form untuk update
    const onSubmit: SubmitHandler<HabitatFormValues> = (data) => {
        setIsSubmitting(true);
        setIsSuccess(false);
        setIsError(false);

        const formData = new FormData();
        formData.append("name", data.name);

        if (data.description) {
            formData.append("description", data.description);
        } else {
            formData.append("description", "");
        }

        // Method spoofing for PUT request
        formData.append("_method", "PUT");

        router.post(
            route("plants.habitats.update", [plant.id, habitat.id]),
            formData,
            {
                onSuccess: () => {
                    setIsSubmitting(false);
                    setIsSuccess(true);
                    toast.success("Habitat berhasil diperbarui!");
                    setTimeout(() => {
                        router.visit(route("plants.show", plant.id));
                    }, 2000);
                },
                onError: (formErrors) => {
                    setIsSubmitting(false);
                    setIsError(true);
                    toast.error(
                        "Gagal memperbarui habitat. Silakan periksa form."
                    );
                    Object.entries(formErrors).forEach(([key, value]) => {
                        setError(key as keyof HabitatFormValues, {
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
                <div className="py-8 bg-gradient-to-br from-teal-50/50 via-white to-emerald-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <LoadingState
                            title="Memperbarui habitat..."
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
            <Head title={`Edit Habitat untuk ${plant.name}`} />

            <div className="py-8 bg-gradient-to-br from-teal-50/50 via-white to-emerald-50/30 min-h-screen">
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
                            { label: "Edit Habitat" },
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
                                title="Edit Habitat"
                                description={`Perbarui informasi habitat alami untuk tanaman ${plant.name}.`}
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
                            <div className="bg-white rounded-xl border border-teal-100 p-6 shadow-sm">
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
                                            Mengedit habitat: {habitat.name}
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
                                            Habitat berhasil diperbarui. Anda
                                            akan diarahkan kembali.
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
                            {/* Habitat Name Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Nama Habitat"
                                    description="Ubah nama lokasi habitat alami tanaman"
                                    icon={
                                        <TreePine className="w-5 h-5 text-teal-600" />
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
                                                label="Nama Habitat"
                                                placeholder="Contoh: Hutan Hujan Tropis, Dataran Tinggi, Pesisir Pantai, dll."
                                                error={
                                                    fieldState.error?.message
                                                }
                                                required
                                                size="md"
                                                hint="💡 Sebutkan lokasi atau tipe habitat tempat tanaman ini biasa ditemukan"
                                            />
                                        )}
                                    />

                                    {/* Info for habitat */}
                                    {watchedName?.trim() && (
                                        <div className="mt-4 p-4 bg-teal-50 border border-teal-200 rounded-lg">
                                            <div className="flex items-start space-x-3">
                                                <div className="flex-shrink-0">
                                                    <MapPin className="w-5 h-5 text-teal-600 mt-0.5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-teal-900 mb-1">
                                                        Habitat yang Dipilih:{" "}
                                                        {watchedName}
                                                    </h4>
                                                    <p className="text-sm text-teal-700">
                                                        Pastikan nama habitat
                                                        ini sesuai dengan lokasi
                                                        alami tempat tanaman
                                                        biasa ditemukan.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Show current habitat info */}
                                    {habitat.name && (
                                        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                                            <div className="flex items-start space-x-3">
                                                <div className="flex-shrink-0">
                                                    <Edit3 className="w-5 h-5 text-amber-500 mt-0.5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-amber-900 mb-1">
                                                        Habitat Saat Ini
                                                    </h4>
                                                    <p className="text-sm text-amber-700">
                                                        {habitat.name}
                                                        {habitat.description && (
                                                            <span className="block mt-1 italic">
                                                                {habitat
                                                                    .description
                                                                    .length >
                                                                100
                                                                    ? `${habitat.description.substring(
                                                                          0,
                                                                          100
                                                                      )}...`
                                                                    : habitat.description}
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
                                    title="Deskripsi Habitat"
                                    description="Perbarui karakteristik dan kondisi habitat ini"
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
                                                label="Deskripsi Detail Habitat"
                                                placeholder="Jelaskan secara detail karakteristik habitat ini seperti kondisi iklim, ketinggian, jenis tanah, suhu, kelembaban, dll."
                                                rows={6}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                size="md"
                                                hint="Berikan informasi yang lengkap tentang kondisi lingkungan habitat ini"
                                            />
                                        )}
                                    />

                                    {/* Info box about habitat description */}
                                    <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                                        <div className="flex items-start space-x-3">
                                            <div className="flex-shrink-0">
                                                <FileText className="w-5 h-5 text-purple-600 mt-0.5" />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-medium text-purple-900 mb-1">
                                                    Tips Deskripsi Habitat
                                                </h4>
                                                <p className="text-sm text-purple-700">
                                                    Sertakan informasi seperti:
                                                    ketinggian dari permukaan
                                                    laut, kondisi iklim, jenis
                                                    tanah, curah hujan, suhu
                                                    rata-rata, dan kondisi
                                                    lingkungan lainnya.
                                                </p>
                                            </div>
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
                                                : "Perbarui Habitat"}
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
