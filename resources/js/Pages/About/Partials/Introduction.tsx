"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, TrendingUp, Shield, BookOpen, Leaf } from "lucide-react";

const Introduction: React.FC = () => {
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

    const stats = [
        {
            icon: Globe,
            number: "35,000",
            label: "Jenis Tanaman di Indonesia",
            description: "~10% dari jenis tanaman di dunia",
            color: "green",
        },
        {
            icon: Leaf,
            number: "1,000",
            label: "Tanaman Obat Teridentifikasi",
            description: "Yang telah dimanfaatkan masyarakat",
            color: "emerald",
        },
        {
            icon: TrendingUp,
            number: "80%",
            label: "Penduduk Dunia",
            description: "Memilih produk herbal untuk pengobatan",
            color: "teal",
        },
    ];

    return (
        <motion.section
            className="relative bg-gradient-to-b from-white via-green-50/30 to-emerald-50/50 py-24 overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-32 left-20"
                    animate={{
                        y: [0, -15, 0],
                        opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <BookOpen className="w-32 h-32 text-green-300/20" />
                </motion.div>

                <motion.div
                    className="absolute bottom-20 right-16 w-80 h-80 bg-emerald-200/10 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, -30, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    variants={itemVariants}
                >
                    <motion.div
                        className="flex items-center justify-center space-x-2 mb-6"
                        whileHover={{ scale: 1.05 }}
                    >
                        <motion.div
                            className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center"
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.8 }}
                        >
                            <Globe className="w-5 h-5 text-emerald-600" />
                        </motion.div>
                        <span className="text-emerald-600 font-medium text-lg">
                            Latar Belakang
                        </span>
                    </motion.div>

                    <h2 className="text-4xl sm:text-5xl font-serif font-bold text-green-900 leading-tight mb-6">
                        Kekayaan Alam{" "}
                        <span className="text-emerald-700">Indonesia</span>
                    </h2>
                </motion.div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                    {/* Text Content */}
                    <motion.div className="space-y-6" variants={itemVariants}>
                        <div className="prose prose-lg prose-green max-w-none">
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Indonesia memiliki kurang lebih{" "}
                                <span className="font-bold text-green-700">
                                    35.000 jenis tanaman
                                </span>{" "}
                                atau sekitar 10% dari jumlah jenis tanaman di
                                dunia. Namun hanya{" "}
                                <span className="font-bold text-emerald-700">
                                    1.000 jenis tanaman
                                </span>{" "}
                                yang telah dimanfaatkan oleh masyarakat untuk
                                upaya penyembuhan dan pencegahan suatu penyakit,
                                peningkatan daya tahan dan pengembalian
                                kesegaran tubuh.
                            </p>

                            <p className="text-lg text-gray-700 leading-relaxed">
                                Saat ini trend pengobatan masyarakat mengarah
                                pada{" "}
                                <span className="font-bold text-teal-700">
                                    bahan alam (back to nature)
                                </span>
                                . Hampir 80% penduduk dunia memilih produk
                                herbal untuk mengobati penyakit yang diderita.
                                Kondisi ini dapat memicu terjadinya pengambilan
                                tanaman secara liar.
                            </p>

                            <motion.div
                                className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-400 p-6 rounded-r-xl"
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="flex items-center mb-2">
                                    <Shield className="w-6 h-6 text-red-600 mr-3" />
                                    <h3 className="font-bold text-red-800">
                                        Tantangan Konservasi
                                    </h3>
                                </div>
                                <p className="text-red-700">
                                    Keanekaragaman hayati di Indonesia telah,
                                    dan sedang mengalami proses degradasi pada
                                    tingkat yang mengkhawatirkan. Upaya
                                    konservasi tumbuhan merupakan harga mati
                                    sebagai upaya menjaga warisan anak cucu.
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Stats Grid */}
                    <motion.div
                        className="grid grid-cols-1 gap-6"
                        variants={containerVariants}
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-green-100 shadow-lg hover:shadow-xl transition-all duration-300"
                                variants={itemVariants}
                                whileHover={{
                                    y: -5,
                                    scale: 1.02,
                                }}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                            >
                                <div className="flex items-start space-x-4">
                                    <motion.div
                                        className={`w-14 h-14 bg-gradient-to-br from-${stat.color}-400 to-${stat.color}-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.8 }}
                                    >
                                        <stat.icon className="w-7 h-7 text-white" />
                                    </motion.div>
                                    <div className="flex-1">
                                        <motion.div
                                            className={`text-3xl font-bold text-${stat.color}-700 mb-1`}
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                delay: 0.5 + index * 0.1,
                                                type: "spring",
                                            }}
                                        >
                                            {stat.number}
                                        </motion.div>
                                        <h3
                                            className={`font-semibold text-${stat.color}-800 mb-1`}
                                        >
                                            {stat.label}
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            {stat.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Call to Action */}
                <motion.div
                    className="text-center bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-8 border border-green-100"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                >
                    <motion.div
                        className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"
                        animate={{
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <Leaf className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-green-900 mb-4">
                        Solusi Berkelanjutan
                    </h3>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                        Universitas Airlangga melalui Fakultas Sains dan
                        Teknologi, bersinergi dengan PT. Intiland Grande, dalam
                        upaya konservasi tumbuhan obat dengan konsep botanical
                        garden. Sinergi ini diwujudkan dalam{" "}
                        <span className="font-bold text-emerald-700">
                            "Taman Husada Graha Famili"
                        </span>
                        , sebagai bentuk kontribusi dalam bidang edukasi dan
                        konservasi tumbuhan obat.
                    </p>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default Introduction;
