import { useState } from "react";
import { motion } from "framer-motion";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import {
    User as UserIcon,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Shield,
    Edit3,
    Camera,
    Clock,
    CheckCircle,
    AlertCircle,
} from "lucide-react";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { Badge } from "@/Components/ui/badge";
import { Card, CardContent, CardHeader } from "@/Components/ui/card";
import { User } from "@/types";
import { formatDate } from "@/lib/utils";

interface ProfileIndexProps {
    user: User;
}

export default function ProfileIndex({ user }: ProfileIndexProps) {
    const [imageError, setImageError] = useState(false);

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

    const getProfileCompleteness = () => {
        const fields = [
            user.name,
            user.email,
            user.phone,
            user.address,
            user.image,
        ];

        const filledFields = fields.filter(
            (field) => field && field.trim() !== ""
        ).length;
        return Math.round((filledFields / fields.length) * 100);
    };

    const profileCompleteness = getProfileCompleteness();

    return (
        <AuthenticatedLayout title="Profil Saya">
            <Head title="Profil Saya" />

            <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Dashboard",
                                href: route("dashboard"),
                            },
                            {
                                label: "Profil Saya",
                            },
                        ]}
                    />

                    <Header
                        title="Profil Saya"
                        description="Kelola informasi profil dan pengaturan akun Anda"
                        icon={<UserIcon className="w-full h-full" />}
                        actions={[
                            {
                                label: "Edit Profil",
                                href: route("profile.edit"),
                                variant: "primary",
                                icon: <Edit3 className="w-4 h-4" />,
                            },
                            {
                                label: "Ubah Password",
                                href: route("profile.password.edit"),
                                variant: "secondary",
                                icon: <Shield className="w-4 h-4" />,
                            },
                        ]}
                    />

                    <motion.div
                        className="space-y-6"
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                    >
                        {/* Profile Overview Card */}
                        <motion.div variants={itemVariants}>
                            <Card className="overflow-hidden">
                                <div className="relative bg-gradient-to-r from-emerald-500 to-blue-600 h-32 sm:h-40">
                                    {/* Background Pattern */}

                                    {/* Profile Image */}
                                    <div className="absolute -bottom-12 left-6 sm:left-8">
                                        <div className="relative">
                                            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white bg-white shadow-xl overflow-hidden">
                                                {user.image ? (
                                                    <img
                                                        src={`/storage/images/users/${user.image}`}
                                                        alt={user.name}
                                                        className="w-full h-full object-cover"
                                                        onError={() =>
                                                            setImageError(true)
                                                        }
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center">
                                                        <UserIcon className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Camera Icon for Upload */}
                                            <Link
                                                href={route("profile.edit")}
                                                className="absolute bottom-0 right-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg hover:bg-emerald-600 transition-colors"
                                            >
                                                <Camera className="w-4 h-4 text-white" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <CardContent className="pt-16 sm:pt-20">
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-3">
                                                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                                                    {user.name}
                                                </h1>
                                                <Badge
                                                    variant={
                                                        user.role === "admin"
                                                            ? "default"
                                                            : "secondary"
                                                    }
                                                    className="capitalize"
                                                >
                                                    <Shield className="w-3 h-3 mr-1" />
                                                    {user.role}
                                                </Badge>
                                            </div>

                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Calendar className="w-4 h-4" />
                                                <span>
                                                    Bergabung{" "}
                                                    {formatDate(
                                                        user.created_at
                                                    )}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Profile Completeness */}
                                        <div className="bg-gray-50 rounded-lg p-4 min-w-[200px]">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm font-medium text-gray-700">
                                                    Kelengkapan Profil
                                                </span>
                                                <span className="text-sm font-bold text-emerald-600">
                                                    {profileCompleteness}%
                                                </span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div
                                                    className="bg-gradient-to-r from-emerald-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                                                    style={{
                                                        width: `${profileCompleteness}%`,
                                                    }}
                                                />
                                            </div>
                                            {profileCompleteness < 100 && (
                                                <p className="text-xs text-gray-500 mt-2">
                                                    Lengkapi profil untuk
                                                    pengalaman yang lebih baik
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        <motion.div
                            variants={itemVariants}
                            className="flex flex-col gap-6"
                        >
                            <Card>
                                <CardHeader>
                                    <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                                        <UserIcon className="w-5 h-5 text-emerald-500" />
                                        Informasi Personal
                                    </h2>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        {/* Name */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">
                                                Nama Lengkap
                                            </label>
                                            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                                <UserIcon className="w-4 h-4 text-gray-400" />
                                                <span className="text-gray-900">
                                                    {user.name}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Email */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">
                                                Email
                                            </label>
                                            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                                <Mail className="w-4 h-4 text-gray-400" />
                                                <span className="text-gray-900">
                                                    {user.email}
                                                </span>
                                                {user.email_verified_at ? (
                                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                                ) : (
                                                    <AlertCircle className="w-4 h-4 text-amber-500" />
                                                )}
                                            </div>
                                        </div>

                                        {/* Phone */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">
                                                Nomor Telepon
                                            </label>
                                            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                                <Phone className="w-4 h-4 text-gray-400" />
                                                <span className="text-gray-900">
                                                    {user.phone || (
                                                        <span className="text-gray-400 italic">
                                                            Belum diisi
                                                        </span>
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Address */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">
                                            Alamat
                                        </label>
                                        <div className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
                                            <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                                            <span className="text-gray-900">
                                                {user.address || (
                                                    <span className="text-gray-400 italic">
                                                        Belum diisi
                                                    </span>
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            {/* Account Status */}
                            <Card>
                                <CardHeader>
                                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                        <Shield className="w-5 h-5 text-blue-500" />
                                        Status Akun
                                    </h3>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">
                                            Email
                                        </span>
                                        <div className="flex items-center gap-2">
                                            {user.email_verified_at ? (
                                                <>
                                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                                    <span className="text-sm text-green-600 font-medium">
                                                        Terverifikasi
                                                    </span>
                                                </>
                                            ) : (
                                                <>
                                                    <AlertCircle className="w-4 h-4 text-amber-500" />
                                                    <span className="text-sm text-amber-600 font-medium">
                                                        Belum Verifikasi
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">
                                            Role
                                        </span>
                                        <Badge
                                            variant={
                                                user.role === "admin"
                                                    ? "default"
                                                    : "secondary"
                                            }
                                            className="capitalize"
                                        >
                                            {user.role}
                                        </Badge>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">
                                            Kelengkapan
                                        </span>
                                        <span className="text-sm font-medium text-emerald-600">
                                            {profileCompleteness}%
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Account Info */}
                            <Card>
                                <CardHeader>
                                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                        <Clock className="w-5 h-5 text-gray-500" />
                                        Informasi Akun
                                    </h3>
                                </CardHeader>
                                <CardContent className="space-y-3 text-sm text-gray-600">
                                    <div className="flex justify-between">
                                        <span>Dibuat</span>
                                        <span>
                                            {formatDate(user.created_at)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Terakhir Update</span>
                                        <span>
                                            {formatDate(user.updated_at)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>ID Pengguna</span>
                                        <span className="font-mono">
                                            #{user.id}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
