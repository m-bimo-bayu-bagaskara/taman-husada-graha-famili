"use client";

import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Globe,
    ArrowLeft,
    AlertCircle,
    CheckCircle,
    X,
    Save,
    MapPin,
    Type,
    Edit3,
} from "lucide-react";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { TextInput } from "@/Components/Input";
import { Button } from "@/Components/Button";
import { Form, FormSection } from "@/Components/Form";
import { LoadingState } from "@/Components/State";
import { Plant, CommonName } from "@/types";
import { motion } from "framer-motion";
import { toast } from "sonner";

// Schema validasi untuk common name (sama dengan Create)
const commonNameSchema = z.object({
    name: z
        .string()
        .min(1, "Nama umum wajib diisi")
        .max(255, "Nama umum maksimal 255 karakter"),
    location: z.string().max(255, "Lokasi maksimal 255 karakter"),
});

type CommonNameFormValues = z.infer<typeof commonNameSchema>;

interface CommonNameEditProps {
    plant: Plant;
    commonName: CommonName;
    errors?: Record<string, string>;
}

export default function CommonNameEdit({
    plant,
    commonName,
    errors = {},
}: CommonNameEditProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);

    const { control, handleSubmit, setError, reset, watch } =
        useForm<CommonNameFormValues>({
            resolver: zodResolver(commonNameSchema),
            defaultValues: {
                name: commonName.name || "",
                location: commonName.location || "",
            },
        });

    const watchedName = watch("name");
    const watchedLocation = watch("location");

    // Proses error dari server jika ada
    React.useEffect(() => {
        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([key, value]) => {
                setError(key as keyof CommonNameFormValues, {
                    type: "server",
                    message: value,
                });
            });
        }
    }, [errors, setError]);

    // Handle submit form untuk update
    const onSubmit: SubmitHandler<CommonNameFormValues> = (data) => {
        setIsSubmitting(true);
        setIsSuccess(false);
        setIsError(false);

        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("location", data.location);
        formData.append("_method", "PUT");

        router.post(
            route("plants.common-names.update", [plant.id, commonName.id]),
            formData,
            {
                onSuccess: () => {
                    setIsSubmitting(false);
                    setIsSuccess(true);
                    toast.success("Nama umum berhasil diperbarui!");
                    setTimeout(() => {
                        router.visit(route("plants.show", plant.id));
                    }, 2000);
                },
                onError: (formErrors) => {
                    setIsSubmitting(false);
                    setIsError(true);
                    toast.error(
                        "Gagal memperbarui nama umum. Silakan periksa form."
                    );

                    Object.entries(formErrors).forEach(([key, value]) => {
                        setError(key as keyof CommonNameFormValues, {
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
                <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <LoadingState
                            title="Memperbarui nama umum..."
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
            <Head title={`Edit Nama Umum untuk ${plant.name}`} />

            <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/30 min-h-screen">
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
                            { label: "Edit Nama Umum" },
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
                                title="Edit Nama Umum"
                                description={`Perbarui nama lokal atau regional untuk tanaman ${plant.name}.`}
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
                            <div className="bg-white rounded-xl border border-blue-100 p-6 shadow-sm">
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
                                            Mengedit nama umum:{" "}
                                            {commonName.name}
                                            {commonName.location &&
                                                ` (${commonName.location})`}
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
                                            Nama umum berhasil diperbarui. Anda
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
                            {/* Common Name Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Nama Umum"
                                    description="Ubah nama lokal atau regional tanaman"
                                    icon={
                                        <Type className="w-5 h-5 text-blue-600" />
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
                                                label="Nama Umum"
                                                placeholder="Contoh: Kunyit, Temulawak, Jahe Merah, dll."
                                                error={
                                                    fieldState.error?.message
                                                }
                                                required
                                                size="md"
                                                hint="💡 Masukkan nama yang umum digunakan masyarakat untuk tanaman ini"
                                            />
                                        )}
                                    />

                                    {/* Info for common name */}
                                    {watchedName?.trim() && (
                                        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                            <div className="flex items-start space-x-3">
                                                <div className="flex-shrink-0">
                                                    <Type className="w-5 h-5 text-blue-600 mt-0.5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-blue-900 mb-1">
                                                        Nama Umum: {watchedName}
                                                    </h4>
                                                    <p className="text-sm text-blue-700">
                                                        Pastikan nama ini mudah
                                                        dipahami dan umum
                                                        digunakan di daerah
                                                        tertentu.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Show current common name info */}
                                    {commonName.name && (
                                        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                                            <div className="flex items-start space-x-3">
                                                <div className="flex-shrink-0">
                                                    <Edit3 className="w-5 h-5 text-amber-500 mt-0.5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-amber-900 mb-1">
                                                        Nama Umum Saat Ini
                                                    </h4>
                                                    <p className="text-sm text-amber-700">
                                                        {commonName.name}
                                                        {commonName.location && (
                                                            <span className="block mt-1 italic">
                                                                📍{" "}
                                                                {
                                                                    commonName.location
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

                            {/* Location Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Lokasi/Daerah"
                                    description="Perbarui daerah atau wilayah penggunaan nama ini"
                                    icon={
                                        <MapPin className="w-5 h-5 text-green-500" />
                                    }
                                    variant="outlined"
                                >
                                    <Controller
                                        name="location"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextInput
                                                {...field}
                                                label="Lokasi/Daerah"
                                                placeholder="Contoh: Jawa Barat, Sumatera, Bali, Indonesia, dll."
                                                error={
                                                    fieldState.error?.message
                                                }
                                                size="md"
                                                hint="Opsional - Sebutkan daerah atau wilayah yang menggunakan nama ini"
                                            />
                                        )}
                                    />

                                    {/* Preview with location */}
                                    {(watchedName?.trim() ||
                                        watchedLocation?.trim()) && (
                                        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                                            <div className="flex items-start space-x-3">
                                                <div className="flex-shrink-0">
                                                    <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium text-green-900 mb-1">
                                                        Preview Nama Umum
                                                    </h4>
                                                    <div className="text-sm text-green-700">
                                                        <span className="font-medium">
                                                            {watchedName ||
                                                                "Nama belum diisi"}
                                                        </span>
                                                        {watchedLocation?.trim() && (
                                                            <span className="text-green-600">
                                                                {" "}
                                                                •{" "}
                                                                {
                                                                    watchedLocation
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-green-600 mt-1">
                                                        {watchedLocation?.trim()
                                                            ? `Nama ini digunakan di daerah ${watchedLocation}`
                                                            : "Nama ini berlaku secara umum (tanpa batasan daerah)"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Info box about location */}
                                    <div className="mt-4 p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                                        <div className="flex items-start space-x-3">
                                            <div className="flex-shrink-0">
                                                <Globe className="w-5 h-5 text-indigo-600 mt-0.5" />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-medium text-indigo-900 mb-1">
                                                    Tips Lokasi
                                                </h4>
                                                <p className="text-sm text-indigo-700">
                                                    Sertakan informasi daerah
                                                    jika nama ini spesifik
                                                    digunakan di wilayah
                                                    tertentu. Kosongkan jika
                                                    nama ini umum digunakan di
                                                    berbagai daerah.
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
                                                : "Perbarui Nama Umum"}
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
