import { motion } from "framer-motion";
import { Link } from "@inertiajs/react";
import { Flower2 } from "lucide-react";

export const Logo = () => (
    <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
        <Link
            href={route("home")}
            className="flex items-center space-x-3 group"
        >
            <div className="relative">
                <motion.div
                    className="h-12 w-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                >
                    <img
                        src="/assets/images/logo.png"
                        alt="Taman Husada Graha Famili Logo"
                        className="h-8 w-8 object-contain"
                    />
                </motion.div>
                <motion.div
                    className="absolute -inset-1 bg-green-100 rounded-xl opacity-0 blur"
                    whileHover={{ opacity: 0.3 }}
                    transition={{ duration: 0.5 }}
                />
            </div>
            <div className="flex flex-col">
                <motion.span
                    className="text-xl font-serif font-bold bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent leading-tight"
                    whileHover={{
                        backgroundImage:
                            "linear-gradient(to right, rgb(34 197 94), rgb(74 222 128))",
                    }}
                    transition={{ duration: 0.5 }}
                >
                    Taman Husada
                </motion.span>
                <motion.span
                    className="text-sm font-medium text-green-600 leading-tight"
                    whileHover={{ color: "rgb(34 197 94)" }}
                    transition={{ duration: 0.3 }}
                >
                    Graha Famili
                </motion.span>
            </div>
        </Link>
    </motion.div>
);
