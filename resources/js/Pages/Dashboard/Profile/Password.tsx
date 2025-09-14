import { useState } from "react";
import { motion } from "framer-motion";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    Lock,
    Key,
    Shield,
    Save,
    ArrowLeft,
    CheckCircle,
    X,
    Eye,
    EyeOff,
    AlertTriangle,
} from "lucide-react";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { Form, FormSection } from "@/Components/Form";
import { PasswordInput } from "@/Components/Input";
import { Button } from "@/Components/Button";
import { LoadingState, ErrorState } from "@/Components/State";
import { toast } from "sonner";
import React from "react";
import { User } from "@/types";

interface PasswordEditProps {
    user: User;
    errors?: Record<string, string>;
}

// Validation schema
const passwordSchema = z
    .object({
        current_password: z.string().min(1, "Password saat ini wajib diisi"),
        password: z
            .string()
            .min(8, "Password minimal 8 karakter")
            .regex(/[a-z]/, "Password harus mengandung huruf kecil")
            .regex(/[A-Z]/, "Password harus mengandung huruf besar")
            .regex(/[0-9]/, "Password harus mengandung angka")
            .regex(/[^a-zA-Z0-9]/, "Password harus mengandung simbol"),
        password_confirmation: z
            .string()
            .min(1, "Konfirmasi password wajib diisi"),
        _method: z.literal("PUT"),
    })
    .refine((data) => data.password === data.password_confirmation, {
        message: "Konfirmasi password tidak sesuai",
        path: ["password_confirmation"],
    });

type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function EditPassword({ user, errors = {} }: PasswordEditProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { control, handleSubmit, setError, reset, watch } =
        useForm<PasswordFormValues>({
            resolver: zodResolver(passwordSchema),
            defaultValues: {
                current_password: "",
                password: "",
                password_confirmation: "",
                _method: "PUT",
            },
        });

    const watchedPassword = watch("password");

    React.useEffect(() => {
        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([key, value]) => {
                setError(key as keyof PasswordFormValues, {
                    type: "server",
                    message: value,
                });
            });
        }
    }, [errors, setError]);

    const onSubmit = (data: PasswordFormValues) => {
        setIsSubmitting(true);
        setIsSuccess(false);
        setIsError(false);

        router.put(route("profile.password.update"), data, {
            onSuccess: () => {
                setIsSubmitting(false);
                setIsSuccess(true);
                toast.success("Password berhasil diubah!");
                reset();
                setTimeout(() => {
                    router.visit(route("profile.index"));
                }, 2000);
            },
            onError: (errors) => {
                setIsSubmitting(false);
                setIsError(true);

                Object.entries(errors).forEach(([key, value]) => {
                    setError(key as keyof PasswordFormValues, {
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

    // Password strength checker
    const getPasswordStrength = (password: string) => {
        const checks = {
            length: password.length >= 8,
            lowercase: /[a-z]/.test(password),
            uppercase: /[A-Z]/.test(password),
            number: /[0-9]/.test(password),
            symbol: /[^a-zA-Z0-9]/.test(password),
        };

        const passedChecks = Object.values(checks).filter(Boolean).length;

        if (passedChecks === 5)
            return { level: "strong", color: "emerald", percentage: 100 };
        if (passedChecks >= 3)
            return { level: "medium", color: "yellow", percentage: 60 };
        if (passedChecks >= 1)
            return { level: "weak", color: "red", percentage: 30 };
        return { level: "very-weak", color: "gray", percentage: 0 };
    };

    const passwordStrength = getPasswordStrength(watchedPassword || "");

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
            <AuthenticatedLayout title="Ubah Password">
                <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <LoadingState
                            title="Mengubah password..."
                            description="Mohon tunggu, password sedang diproses"
                            size="lg"
                        />
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout title="Ubah Password">
            <Head title="Ubah Password" />

            <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Profil",
                                href: route("profile.index"),
                            },
                            {
                                label: "Ubah Password",
                            },
                        ]}
                    />

                    <Header
                        title="Ubah Password"
                        description="Perbarui password Anda untuk menjaga keamanan akun"
                        icon={<Shield className="w-full h-full" />}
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
                                            Password berhasil diubah. Anda akan
                                            diarahkan kembali.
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
                                    title="Gagal mengubah password"
                                    description="Terjadi kesalahan saat mengubah password. Silakan periksa form dan coba lagi."
                                    retryAction={() => setIsError(false)}
                                    retryText="Tutup"
                                    size="sm"
                                    className="mb-8"
                                />
                            </motion.div>
                        )}

                        {/* Security Notice */}
                        <motion.div variants={itemVariants}>
                            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0 bg-amber-100 rounded-full p-2">
                                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg font-medium text-amber-800 mb-2">
                                            Tips Keamanan Password
                                        </h3>
                                        <ul className="text-amber-700 space-y-1 text-sm">
                                            <li>
                                                • Gunakan kombinasi huruf besar,
                                                kecil, angka, dan simbol
                                            </li>
                                            <li>
                                                • Minimal 8 karakter panjang
                                            </li>
                                            <li>
                                                • Jangan gunakan informasi
                                                personal (nama, tanggal lahir)
                                            </li>
                                            <li>
                                                • Ganti password secara berkala
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <Form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-8"
                        >
                            {/* Current Password Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Password Saat Ini"
                                    description="Masukkan password yang sedang Anda gunakan"
                                    icon={
                                        <Key className="w-5 h-5 text-red-500" />
                                    }
                                    variant="outlined"
                                    required
                                >
                                    <Controller
                                        name="current_password"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <PasswordInput
                                                {...field}
                                                label="Password Saat Ini"
                                                placeholder="Masukkan password saat ini"
                                                prefix={
                                                    <Key className="w-4 h-4 text-gray-400" />
                                                }
                                                suffix={
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setShowCurrentPassword(
                                                                !showCurrentPassword
                                                            )
                                                        }
                                                        className="text-gray-400 hover:text-gray-600"
                                                    >
                                                        {showCurrentPassword ? (
                                                            <EyeOff className="w-4 h-4" />
                                                        ) : (
                                                            <Eye className="w-4 h-4" />
                                                        )}
                                                    </button>
                                                }
                                                required
                                                error={
                                                    fieldState.error?.message
                                                }
                                                size="md"
                                            />
                                        )}
                                    />
                                </FormSection>
                            </motion.div>

                            {/* New Password Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Password Baru"
                                    description="Buat password baru yang kuat dan aman"
                                    icon={
                                        <Lock className="w-5 h-5 text-emerald-500" />
                                    }
                                    variant="elevated"
                                    required
                                >
                                    <div className="space-y-6">
                                        <Controller
                                            name="password"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <div className="space-y-3">
                                                    <PasswordInput
                                                        {...field}
                                                        label="Password Baru"
                                                        placeholder="Masukkan password baru"
                                                        prefix={
                                                            <Lock className="w-4 h-4 text-gray-400" />
                                                        }
                                                        suffix={
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setShowNewPassword(
                                                                        !showNewPassword
                                                                    )
                                                                }
                                                                className="text-gray-400 hover:text-gray-600"
                                                            >
                                                                {showNewPassword ? (
                                                                    <EyeOff className="w-4 h-4" />
                                                                ) : (
                                                                    <Eye className="w-4 h-4" />
                                                                )}
                                                            </button>
                                                        }
                                                        required
                                                        error={
                                                            fieldState.error
                                                                ?.message
                                                        }
                                                        size="md"
                                                    />

                                                    {/* Password Strength Indicator */}
                                                    {watchedPassword && (
                                                        <div className="space-y-2">
                                                            <div className="flex items-center justify-between text-sm">
                                                                <span className="text-gray-600">
                                                                    Kekuatan
                                                                    Password:
                                                                </span>
                                                                <span
                                                                    className={`font-medium ${
                                                                        passwordStrength.level ===
                                                                        "strong"
                                                                            ? "text-emerald-600"
                                                                            : passwordStrength.level ===
                                                                              "medium"
                                                                            ? "text-yellow-600"
                                                                            : "text-red-600"
                                                                    }`}
                                                                >
                                                                    {passwordStrength.level ===
                                                                    "strong"
                                                                        ? "Kuat"
                                                                        : passwordStrength.level ===
                                                                          "medium"
                                                                        ? "Sedang"
                                                                        : "Lemah"}
                                                                </span>
                                                            </div>
                                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                                <div
                                                                    className={`h-2 rounded-full transition-all duration-300 bg-${passwordStrength.color}-500`}
                                                                    style={{
                                                                        width: `${passwordStrength.percentage}%`,
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        />

                                        <Controller
                                            name="password_confirmation"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <PasswordInput
                                                    {...field}
                                                    label="Konfirmasi Password Baru"
                                                    placeholder="Ulangi password baru"
                                                    prefix={
                                                        <Shield className="w-4 h-4 text-gray-400" />
                                                    }
                                                    suffix={
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setShowConfirmPassword(
                                                                    !showConfirmPassword
                                                                )
                                                            }
                                                            className="text-gray-400 hover:text-gray-600"
                                                        >
                                                            {showConfirmPassword ? (
                                                                <EyeOff className="w-4 h-4" />
                                                            ) : (
                                                                <Eye className="w-4 h-4" />
                                                            )}
                                                        </button>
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
                                                ? "Mengubah Password..."
                                                : "Ubah Password"}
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
