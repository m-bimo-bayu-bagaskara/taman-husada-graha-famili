import { useState } from "react";
import { motion } from "framer-motion";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    User as UserIcon,
    Mail,
    Phone,
    Camera,
    Save,
    ArrowLeft,
    CheckCircle,
    X,
    AlertCircle,
    Trash2,
} from "lucide-react";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { Form, FormSection } from "@/Components/Form";
import {
    TextInput,
    EmailInput,
    TextAreaInput,
    FileInput,
} from "@/Components/Input";
import { Button } from "@/Components/Button";
import { LoadingState, ErrorState } from "@/Components/State";
import { toast } from "sonner";
import React from "react";
import { User } from "@/types";

interface ProfileEditProps {
    user: User;
    errors?: Record<string, string>;
}

// Validation schema
const profileSchema = z.object({
    name: z
        .string()
        .min(1, "Nama lengkap wajib diisi")
        .max(255, "Nama terlalu panjang"),
    email: z.string().email("Format email tidak valid"),
    phone: z.string().optional().nullable(),
    address: z.string().optional().nullable(),
    image: z
        .instanceof(File)
        .optional()
        .nullable()
        .refine((file) => {
            if (!file) return true;
            return file.size <= 2 * 1024 * 1024;
        }, "Ukuran file maksimal 2MB")
        .refine((file) => {
            if (!file) return true;
            return [
                "image/jpeg",
                "image/jpg",
                "image/png",
                "image/webp",
            ].includes(file.type);
        }, "Format file harus JPG, PNG, atau WebP"),
    remove_image: z.boolean().optional(),
    _method: z.literal("PUT"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function EditProfile({ user, errors = {} }: ProfileEditProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(
        user.image ? `/storage/images/users/${user.image}` : null
    );
    const [removeCurrentImage, setRemoveCurrentImage] = useState(false);

    const { control, handleSubmit, setError, reset, watch, setValue } =
        useForm<ProfileFormValues>({
            resolver: zodResolver(profileSchema),
            defaultValues: {
                name: user.name || "",
                email: user.email || "",
                phone: user.phone || "",
                address: user.address || "",
                image: null,
                remove_image: false,
                _method: "PUT",
            },
        });

    const watchedImage = watch("image");

    React.useEffect(() => {
        if (watchedImage && watchedImage instanceof File) {
            const url = URL.createObjectURL(watchedImage);
            setImagePreview(url);
            setRemoveCurrentImage(false); // Reset remove flag when new image is selected
            setValue("remove_image", false);
            return () => URL.revokeObjectURL(url);
        }
    }, [watchedImage, setValue]);

    React.useEffect(() => {
        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([key, value]) => {
                setError(key as keyof ProfileFormValues, {
                    type: "server",
                    message: value,
                });
            });
        }
    }, [errors, setError]);

    const handleRemoveCurrentImage = () => {
        setRemoveCurrentImage(true);
        setImagePreview(null);
        setValue("remove_image", true);
        setValue("image", null);
    };

    const handleRestoreCurrentImage = () => {
        setRemoveCurrentImage(false);
        setImagePreview(
            user.image ? `/storage/images/users/${user.image}` : null
        );
        setValue("remove_image", false);
    };

    const onSubmit = (data: ProfileFormValues) => {
        const formData = new FormData();

        // Append all form data
        Object.entries(data).forEach(([key, value]) => {
            if (value === null || value === undefined || value === "") {
                return;
            }
            if (key === "image" && value instanceof File) {
                formData.append(key, value);
            } else if (typeof value === "boolean") {
                formData.append(key, value ? "1" : "0");
            } else if (typeof value === "string") {
                formData.append(key, value);
            }
        });
        setIsSubmitting(true);
        setIsSuccess(false);
        setIsError(false);

        router.post(route("profile.update"), Object.fromEntries(formData), {
            forceFormData: true,
            onSuccess: () => {
                setIsSubmitting(false);
                setIsSuccess(true);
                toast.success("Profil berhasil diperbarui!");
                setTimeout(() => {
                    router.visit(route("profile.index"));
                }, 2000);
            },
            onError: (errors) => {
                setIsSubmitting(false);
                setIsError(true);

                Object.entries(errors).forEach(([key, value]) => {
                    setError(key as keyof ProfileFormValues, {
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
        });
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
            <AuthenticatedLayout title="Edit Profil">
                <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <LoadingState
                            title="Menyimpan profil..."
                            description="Mohon tunggu, data sedang diproses"
                            size="lg"
                        />
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout title="Edit Profil">
            <Head title="Edit Profil" />

            <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Profil",
                                href: route("profile.index"),
                            },
                            {
                                label: "Edit Profil",
                            },
                        ]}
                    />

                    <Header
                        title="Edit Profil"
                        description="Perbarui informasi profil dan data personal Anda"
                        icon={<UserIcon className="w-full h-full" />}
                        actions={[
                            {
                                label: "Kembali",
                                href: route("profile.index"),
                                variant: "secondary",
                                icon: <ArrowLeft className="w-4 h-4" />,
                            },
                        ]}
                    />

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="space-y-6"
                    >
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
                                            Profil berhasil diperbarui. Anda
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
                            <motion.div variants={itemVariants}>
                                <ErrorState
                                    title="Gagal menyimpan profil"
                                    description="Terjadi kesalahan saat menyimpan data. Silakan periksa form dan coba lagi."
                                    retryAction={() => setIsError(false)}
                                    retryText="Tutup"
                                    size="sm"
                                    className="mb-8"
                                />
                            </motion.div>
                        )}

                        <Form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-8"
                        >
                            {/* Profile Picture Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Foto Profil"
                                    description="Upload foto profil Anda"
                                    icon={
                                        <Camera className="w-5 h-5 text-blue-500" />
                                    }
                                    variant="elevated"
                                >
                                    <div className="flex flex-col items-center gap-6">
                                        {/* Current Profile Picture */}
                                        <div className="flex-shrink-0 relative">
                                            <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gradient-to-br from-blue-400 to-emerald-500">
                                                {imagePreview &&
                                                !removeCurrentImage ? (
                                                    <img
                                                        src={imagePreview}
                                                        alt="Profile Preview"
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <UserIcon className="w-16 h-16 text-white" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Remove Current Image Button */}
                                            {user.image &&
                                                !removeCurrentImage &&
                                                !watchedImage && (
                                                    <motion.button
                                                        type="button"
                                                        onClick={
                                                            handleRemoveCurrentImage
                                                        }
                                                        className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg transition-colors"
                                                        whileHover={{
                                                            scale: 1.1,
                                                        }}
                                                        whileTap={{
                                                            scale: 0.9,
                                                        }}
                                                        title="Hapus foto saat ini"
                                                    >
                                                        <Trash2 className="w-3 h-3" />
                                                    </motion.button>
                                                )}

                                            {/* Restore Current Image Button */}
                                            {removeCurrentImage && (
                                                <motion.button
                                                    type="button"
                                                    onClick={
                                                        handleRestoreCurrentImage
                                                    }
                                                    className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-3 py-1 text-xs shadow-lg transition-colors"
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    Kembalikan
                                                </motion.button>
                                            )}
                                        </div>

                                        {/* Image Status Info */}
                                        {removeCurrentImage && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="text-center"
                                            >
                                                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                                                    <div className="flex items-center justify-center gap-2 text-amber-700">
                                                        <AlertCircle className="w-4 h-4" />
                                                        <span className="text-sm font-medium">
                                                            Foto profil akan
                                                            dihapus
                                                        </span>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {watchedImage && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="text-center"
                                            >
                                                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                                                    <div className="flex items-center justify-center gap-2 text-emerald-700">
                                                        <CheckCircle className="w-4 h-4" />
                                                        <span className="text-sm font-medium">
                                                            Foto baru siap
                                                            diupload
                                                        </span>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {/* File Upload */}
                                        <div className="flex-1 w-full">
                                            <Controller
                                                name="image"
                                                control={control}
                                                render={({
                                                    field: {
                                                        value,
                                                        onChange,
                                                        ...field
                                                    },
                                                    fieldState,
                                                }) => (
                                                    <FileInput
                                                        {...field}
                                                        name="image"
                                                        label="Pilih Foto Baru"
                                                        accept="image/*"
                                                        error={
                                                            fieldState.error
                                                                ?.message
                                                        }
                                                        onChange={(
                                                            files: FileList | null
                                                        ) => {
                                                            if (
                                                                files &&
                                                                files.length > 0
                                                            ) {
                                                                const file =
                                                                    files[0];
                                                                onChange(file);
                                                            } else {
                                                                onChange(null);
                                                            }
                                                        }}
                                                        hint="Format: JPG, PNG, maksimal 2MB"
                                                        dragDrop
                                                        size="md"
                                                        multiple={false}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                </FormSection>
                            </motion.div>

                            {/* Basic Information Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Informasi Dasar"
                                    description="Informasi utama akun Anda"
                                    icon={
                                        <UserIcon className="w-5 h-5 text-emerald-500" />
                                    }
                                    variant="outlined"
                                    required
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Controller
                                            name="name"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextInput
                                                    {...field}
                                                    label="Nama Lengkap"
                                                    placeholder="Masukkan nama lengkap Anda"
                                                    prefix={
                                                        <UserIcon className="w-4 h-4 text-gray-400" />
                                                    }
                                                    required
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="email"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <EmailInput
                                                    {...field}
                                                    label="Email"
                                                    placeholder="Masukkan alamat email"
                                                    prefix={
                                                        <Mail className="w-4 h-4 text-gray-400" />
                                                    }
                                                    required
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                    hint={
                                                        !user.email_verified_at ? (
                                                            <span className="flex items-center gap-1 text-amber-600">
                                                                <AlertCircle className="w-3 h-3" />
                                                                Email belum
                                                                terverifikasi
                                                            </span>
                                                        ) : undefined
                                                    }
                                                />
                                            )}
                                        />
                                    </div>
                                </FormSection>
                            </motion.div>

                            {/* Contact Information Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Informasi Kontak"
                                    description="Nomor telepon dan alamat untuk komunikasi"
                                    icon={
                                        <Phone className="w-5 h-5 text-green-500" />
                                    }
                                    variant="filled"
                                >
                                    <div className="space-y-6">
                                        <Controller
                                            name="phone"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextInput
                                                    {...field}
                                                    label="Nomor Telepon"
                                                    placeholder="Contoh: 08123456789"
                                                    prefix={
                                                        <Phone className="w-4 h-4 text-gray-400" />
                                                    }
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                    hint="Format: 08xxxxxxxxx atau +62xxxxxxxxx"
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="address"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextAreaInput
                                                    {...field}
                                                    label="Alamat Lengkap"
                                                    placeholder="Masukkan alamat lengkap Anda..."
                                                    rows={4}
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                    hint="Alamat akan membantu kami memberikan layanan yang lebih baik"
                                                />
                                            )}
                                        />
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
                                                    route("profile.index")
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
                                                ? "Menyimpan..."
                                                : "Simpan Perubahan"}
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
