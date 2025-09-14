import { motion } from "framer-motion";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { FormEventHandler } from "react";
import {
    Leaf,
    TreePine,
    Flower2,
    Sprout,
    Mail,
    User,
    UserPlus,
    Shield,
    Heart,
    LogIn,
} from "lucide-react";
import { Form, FormGroup } from "@/Components/Form";
import { TextInput, PasswordInput } from "@/Components/Input";
import { Button } from "@/Components/Button";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route("register"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8,
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 50 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.8,
            },
        },
    };

    return (
        <GuestLayout
            showNavbar={false}
            showFooter={false}
            fullWidth={true}
            showCard={false}
            showHeader={false}
        >
            <Head title="Daftar - Taman Husada Graha Famili" />

            <motion.div
                className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/80 to-teal-50 pt-20 pb-12 overflow-hidden relative"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {/* Floating Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {/* Animated botanical elements */}
                    <motion.div
                        className="absolute top-20 left-16"
                        animate={{
                            y: [0, -25, 0],
                            rotate: [0, 10, 0],
                            opacity: [0.1, 0.3, 0.1],
                        }}
                        transition={{
                            duration: 9,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <Sprout className="w-28 h-28 text-green-400/25" />
                    </motion.div>

                    <motion.div
                        className="absolute top-32 right-20"
                        animate={{
                            x: [0, 20, 0],
                            y: [0, -15, 0],
                            rotate: [0, -8, 0],
                            opacity: [0.2, 0.4, 0.2],
                        }}
                        transition={{
                            duration: 11,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 2,
                        }}
                    >
                        <TreePine className="w-24 h-24 text-emerald-400/30" />
                    </motion.div>

                    <motion.div
                        className="absolute bottom-32 left-1/4"
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 15, 0],
                            opacity: [0.15, 0.35, 0.15],
                        }}
                        transition={{
                            duration: 13,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 4,
                        }}
                    >
                        <Flower2 className="w-32 h-32 text-teal-400/25" />
                    </motion.div>

                    <motion.div
                        className="absolute bottom-20 right-1/3"
                        animate={{
                            y: [0, -30, 0],
                            x: [0, 10, 0],
                            opacity: [0.2, 0.5, 0.2],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1,
                        }}
                    >
                        <Leaf className="w-24 h-24 text-lime-400/35" />
                    </motion.div>

                    {/* Animated blob backgrounds */}
                    <motion.div
                        className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-300/15 rounded-full mix-blend-multiply filter blur-3xl"
                        animate={{
                            scale: [1, 1.4, 1],
                            x: [0, -30, 0],
                            y: [0, 25, 0],
                        }}
                        transition={{
                            duration: 16,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />

                    <motion.div
                        className="absolute top-1/3 right-1/4 w-80 h-80 bg-emerald-200/20 rounded-full mix-blend-multiply filter blur-3xl"
                        animate={{
                            scale: [1.2, 1, 1.2],
                            x: [0, 40, 0],
                            y: [0, -35, 0],
                        }}
                        transition={{
                            duration: 14,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 3,
                        }}
                    />

                    <motion.div
                        className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-teal-200/18 rounded-full mix-blend-multiply filter blur-3xl"
                        animate={{
                            scale: [1, 1.6, 1],
                            rotate: [0, 180, 360],
                        }}
                        transition={{
                            duration: 22,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 2,
                        }}
                    />
                </div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-md mx-auto">
                        {/* Register Card */}
                        <motion.div
                            className="relative"
                            variants={cardVariants}
                        >
                            {/* Card Background with Glass Effect */}
                            <div className="absolute inset-0 bg-white/85 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60" />

                            {/* Card Glow Effect */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-br from-green-400/5 to-emerald-600/5 rounded-3xl"
                                animate={{
                                    opacity: [0.5, 1, 0.5],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />

                            {/* Card Content */}
                            <div className="relative p-8 sm:p-10">
                                {/* Logo and Header */}
                                <motion.div
                                    className="text-center mb-8"
                                    variants={itemVariants}
                                >
                                    {/* Logo */}
                                    <div className="mx-auto mb-5 flex items-center justify-center">
                                        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full p-3 shadow-lg ring-2 ring-emerald-200/40">
                                            <motion.img
                                                src="assets/images/taman_husada.jpg"
                                                alt="Taman Husada Graha Famili - Taman Tanaman Obat Pertama di Surabaya"
                                                className="object-contain w-28 h-28 rounded-full bg-white"
                                                whileHover={{ scale: 1.07 }}
                                                transition={{
                                                    duration: 0.7,
                                                    ease: "easeInOut",
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <h1 className="text-3xl font-serif font-bold text-emerald-900 mb-2 drop-shadow-sm">
                                        Bergabung dengan Kami
                                    </h1>
                                    <p className="text-emerald-700 text-lg font-medium">
                                        Taman Husada Graha Famili
                                    </p>
                                    <p className="text-gray-600 text-sm mt-2">
                                        Mulai perjalanan herbal Anda bersama
                                        kami
                                    </p>
                                </motion.div>

                                {/* Error Messages */}
                                {Object.keys(errors).length > 0 && (
                                    <motion.div
                                        className="mb-6 bg-red-100/80 backdrop-blur-sm border-l-4 border-red-500 text-red-700 p-4 rounded-lg"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <div className="flex items-start">
                                            <Shield className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                                            <div>
                                                <p className="font-semibold">
                                                    Harap periksa input berikut:
                                                </p>
                                                <ul className="mt-2 list-disc list-inside text-sm space-y-1">
                                                    {Object.entries(errors).map(
                                                        ([key, error]) => (
                                                            <li key={key}>
                                                                {error}
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Register Form */}
                                <Form
                                    onSubmit={submit}
                                    className="space-y-6"
                                    disabled={processing}
                                >
                                    {/* Form Fields Container with Glass Effect */}
                                    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 space-y-5 border border-white/40">
                                        {/* Name Field */}
                                        <motion.div
                                            variants={itemVariants}
                                            whileHover={{ scale: 1.01 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <FormGroup
                                                label="Nama Lengkap"
                                                htmlFor="name"
                                                error={errors.name}
                                                required
                                            >
                                                <TextInput
                                                    id="name"
                                                    type="text"
                                                    name="name"
                                                    value={data.name}
                                                    onChange={(e) =>
                                                        setData(
                                                            "name",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Masukkan nama lengkap Anda"
                                                    prefix={
                                                        <User className="h-5 w-5 text-emerald-500" />
                                                    }
                                                    className="rounded-xl border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500"
                                                    error={errors.name}
                                                    size="lg"
                                                    required
                                                />
                                            </FormGroup>
                                        </motion.div>

                                        {/* Email Field */}
                                        <motion.div
                                            variants={itemVariants}
                                            whileHover={{ scale: 1.01 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <FormGroup
                                                label="Email Address"
                                                htmlFor="email"
                                                error={errors.email}
                                                required
                                            >
                                                <TextInput
                                                    id="email"
                                                    type="email"
                                                    name="email"
                                                    value={data.email}
                                                    onChange={(e) =>
                                                        setData(
                                                            "email",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Masukkan email Anda"
                                                    prefix={
                                                        <Mail className="h-5 w-5 text-emerald-500" />
                                                    }
                                                    className="rounded-xl border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500"
                                                    error={errors.email}
                                                    size="lg"
                                                    required
                                                />
                                            </FormGroup>
                                        </motion.div>

                                        {/* Password Field */}
                                        <motion.div
                                            variants={itemVariants}
                                            whileHover={{ scale: 1.01 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <FormGroup
                                                label="Password"
                                                htmlFor="password"
                                                error={errors.password}
                                                required
                                            >
                                                <PasswordInput
                                                    id="password"
                                                    name="password"
                                                    value={data.password}
                                                    onChange={(e) =>
                                                        setData(
                                                            "password",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Buat password yang kuat"
                                                    className="rounded-xl border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500"
                                                    error={errors.password}
                                                    size="lg"
                                                    required
                                                />
                                            </FormGroup>
                                        </motion.div>

                                        {/* Password Confirmation Field */}
                                        <motion.div
                                            variants={itemVariants}
                                            whileHover={{ scale: 1.01 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <FormGroup
                                                label="Konfirmasi Password"
                                                htmlFor="password_confirmation"
                                                error={
                                                    errors.password_confirmation
                                                }
                                                required
                                            >
                                                <PasswordInput
                                                    id="password_confirmation"
                                                    name="password_confirmation"
                                                    value={
                                                        data.password_confirmation
                                                    }
                                                    onChange={(e) =>
                                                        setData(
                                                            "password_confirmation",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Konfirmasi password Anda"
                                                    className="rounded-xl border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500"
                                                    error={
                                                        errors.password_confirmation
                                                    }
                                                    size="lg"
                                                    required
                                                />
                                            </FormGroup>
                                        </motion.div>
                                        {/* Login Link */}
                                        <motion.div
                                            className="text-center"
                                            variants={itemVariants}
                                        >
                                            <p className="text-gray-600">
                                                Sudah memiliki akun?{" "}
                                                <Link
                                                    href={route("login")}
                                                    className="font-medium text-emerald-600 hover:text-emerald-700 transition-colors duration-200 inline-flex items-center space-x-1"
                                                >
                                                    <span>Masuk di sini</span>
                                                    <LogIn className="w-4 h-4" />
                                                </Link>
                                            </p>
                                        </motion.div>

                                        {/* Submit Button */}
                                        <motion.div
                                            variants={itemVariants}
                                            whileHover={{ y: -2 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full"
                                        >
                                            <Button
                                                type="submit"
                                                disabled={processing}
                                                variant="primary"
                                                size="lg"
                                                className="w-full h-14 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 shadow-lg hover:shadow-emerald-500/30 rounded-xl border-0 text-white font-semibold"
                                                loading={processing}
                                                loadingText="Membuat Akun..."
                                                leftIcon={
                                                    <UserPlus className="w-5 h-5" />
                                                }
                                            >
                                                Buat Akun
                                            </Button>
                                        </motion.div>
                                    </div>
                                </Form>

                                {/* Footer Info */}
                                <motion.div
                                    className="pt-6 border-t border-emerald-100 text-center"
                                    variants={itemVariants}
                                >
                                    <div className="flex items-center justify-center space-x-2 text-emerald-600">
                                        <Heart className="w-4 h-4" />
                                        <span className="text-sm">
                                            Bergabung dalam misi pelestarian
                                            herbal Indonesia
                                        </span>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Decorative Corner Elements */}
                            <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-green-300/50 rounded-tl-xl" />
                            <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-green-300/50 rounded-br-xl" />
                        </motion.div>
                    </div>
                </div>

                {/* Additional Decorative Elements */}
                <motion.div
                    className="absolute top-32 right-16 w-6 h-6 bg-green-400 rounded-full opacity-40"
                    animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.4, 0.8, 0.4],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="absolute bottom-32 left-20 w-5 h-5 bg-emerald-400 rounded-full opacity-30"
                    animate={{
                        y: [0, -20, 0],
                        scale: [1, 1.3, 1],
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                />

                <motion.div
                    className="absolute top-3/4 right-1/4 w-4 h-4 bg-teal-400 rounded-full opacity-35"
                    animate={{
                        x: [0, 15, 0],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                />
            </motion.div>
        </GuestLayout>
    );
}
