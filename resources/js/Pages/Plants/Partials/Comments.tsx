import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    MessageCircle,
    Send,
    Lock,
    User,
    Clock,
    ChevronDown,
    ChevronUp,
    LogIn,
    UserPlus,
    AlertCircle,
} from "lucide-react";
import type { Plant, Comment, User as UserType } from "@/types";
import { router } from "@inertiajs/react";

interface CommentsProps {
    plant: Plant;
    user?: UserType | null;
}

export default function Comments({ plant, user = null }: CommentsProps) {
    const [comments, setComments] = useState<Comment[]>(plant.comments || []);
    const [newComment, setNewComment] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showAllComments, setShowAllComments] = useState(false);
    const [error, setError] = useState<string | null>(null);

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

    const submitComment = async () => {
        if (!newComment.trim() || !user || isSubmitting) return;
        if (newComment.length < 3 || newComment.length > 500) {
            setError("Komentar harus antara 3-500 karakter");
            return;
        }

        setIsSubmitting(true);
        setError(null);
        const tempComment: Comment = {
            id: Date.now(), // Temporary ID
            content: newComment,
            user: user,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            commentable_id: plant.id,
            commentable_type: "Plant",
        };

        // Update UI immediately
        setComments((prev) => [tempComment, ...prev]);
        setNewComment("");

        try {
            router.post(
                route("plants.comments.store", {
                    plant: plant.id,
                }),
                {
                    content: newComment,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    onSuccess: (page) => {
                        const flashData = page.props.flash as any;
                        if (flashData?.comment) {
                            setComments((prev) =>
                                prev.map((comment) =>
                                    comment.id === tempComment.id
                                        ? flashData.comment
                                        : comment
                                )
                            );
                        }
                    },
                    onError: (errors) => {
                        setComments((prev) =>
                            prev.filter(
                                (comment) => comment.id !== tempComment.id
                            )
                        );
                        setNewComment(newComment);
                        setError(
                            errors.message ||
                                "Terjadi kesalahan saat mengirim komentar"
                        );
                    },
                    onFinish: () => {
                        setIsSubmitting(false);
                    },
                }
            );
        } catch (error) {
            setComments((prev) =>
                prev.filter((comment) => comment.id !== tempComment.id)
            );
            setNewComment(newComment); // Restore comment text
            setError("Terjadi kesalahan saat mengirim komentar");
            setIsSubmitting(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    const displayedComments = showAllComments ? comments : comments.slice(0, 3);

    return (
        <motion.div
            className="p-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <div className="max-w-7xl mx-auto">
                {/* Error Alert */}
                {error && (
                    <motion.div
                        className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                        <p className="text-red-700">{error}</p>
                        <button
                            onClick={() => setError(null)}
                            className="ml-auto text-red-500 hover:text-red-700"
                        >
                            ×
                        </button>
                    </motion.div>
                )}

                {/* Comment Form */}
                <motion.div className="mb-8" variants={itemVariants}>
                    {user ? (
                        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-white font-medium text-sm">
                                        {user.name.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className="flex-1">
                                    <div className="mb-3">
                                        <p className="font-medium text-gray-800">
                                            {user.name}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Tulis komentar Anda
                                        </p>
                                    </div>

                                    <textarea
                                        value={newComment}
                                        onChange={(e) => {
                                            setNewComment(e.target.value);
                                            setError(null);
                                        }}
                                        placeholder="Bagikan pengalaman atau pertanyaan Anda tentang tanaman ini..."
                                        className={`w-full p-4 border rounded-xl resize-none focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                                            error
                                                ? "border-red-300 focus:ring-red-500"
                                                : "border-gray-200 focus:ring-blue-500"
                                        }`}
                                        rows={4}
                                        disabled={isSubmitting}
                                        maxLength={500}
                                    />

                                    <div className="flex justify-between items-center mt-4">
                                        <p
                                            className={`text-sm ${
                                                newComment.length > 450
                                                    ? "text-red-500"
                                                    : newComment.length > 400
                                                    ? "text-yellow-500"
                                                    : "text-gray-500"
                                            }`}
                                        >
                                            {newComment.length}/500 karakter
                                        </p>
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                submitComment();
                                            }}
                                            disabled={
                                                !newComment.trim() ||
                                                isSubmitting ||
                                                newComment.length < 3 ||
                                                newComment.length > 500
                                            }
                                            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                        >
                                            {isSubmitting ? (
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            ) : (
                                                <Send className="w-4 h-4" />
                                            )}
                                            {isSubmitting
                                                ? "Mengirim..."
                                                : "Kirim"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* Auth Required State */
                        <div className="relative">
                            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 blur-sm">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                                        <User className="w-5 h-5 text-gray-500" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="mb-3">
                                            <p className="font-medium text-gray-800">
                                                Nama Pengguna
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Tulis komentar Anda
                                            </p>
                                        </div>
                                        <textarea
                                            placeholder="Bagikan pengalaman atau pertanyaan Anda..."
                                            className="w-full p-4 border border-gray-200 rounded-xl resize-none"
                                            rows={4}
                                            disabled
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="absolute inset-0 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-2xl">
                                <div className="text-center space-y-4">
                                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                                        <Lock className="w-8 h-8 text-gray-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                            Login Diperlukan
                                        </h3>
                                        <p className="text-gray-600 mb-4">
                                            Masuk terlebih dahulu untuk
                                            memberikan komentar
                                        </p>
                                        <div className="flex items-center justify-center gap-3">
                                            <button
                                                onClick={() =>
                                                    router.visit("/login")
                                                }
                                                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
                                            >
                                                <LogIn className="w-4 h-4" />
                                                Masuk
                                            </button>
                                            <button
                                                onClick={() =>
                                                    router.visit("/register")
                                                }
                                                className="flex items-center gap-2 px-6 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all"
                                            >
                                                <UserPlus className="w-4 h-4" />
                                                Daftar
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </motion.div>

                <div className="space-y-6">
                    {comments.length > 0 ? (
                        <>
                            <AnimatePresence>
                                {displayedComments.map((comment, index) => {
                                    return (
                                        <motion.div
                                            key={comment.id}
                                            className={`relative bg-white rounded-2xl p-6 shadow-lg border border-gray-100 ${
                                                !user ? "blur-sm" : ""
                                            }`}
                                            variants={itemVariants}
                                            initial="hidden"
                                            animate="visible"
                                            exit="hidden"
                                        >
                                            <div className="flex items-start gap-4">
                                                {/* Avatar */}
                                                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                                                    <span className="text-white font-medium text-sm">
                                                        {comment.user.name
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </span>
                                                </div>

                                                <div className="flex-1">
                                                    {/* Header */}
                                                    <div className="flex items-center justify-between mb-3">
                                                        <div>
                                                            <h4 className="font-semibold text-gray-800">
                                                                {
                                                                    comment.user
                                                                        .name
                                                                }
                                                            </h4>
                                                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                                                <Clock className="w-3 h-3" />
                                                                <span>
                                                                    {new Date(
                                                                        comment.created_at ??
                                                                            ""
                                                                    ).toLocaleDateString(
                                                                        "id-ID",
                                                                        {
                                                                            year: "numeric",
                                                                            month: "long",
                                                                            day: "numeric",
                                                                            hour: "2-digit",
                                                                            minute: "2-digit",
                                                                        }
                                                                    )}
                                                                </span>
                                                                {comment.updated_at &&
                                                                    comment.updated_at !==
                                                                        comment.created_at && (
                                                                        <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                                                                            Diedit
                                                                        </span>
                                                                    )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Content */}
                                                    <div className="mb-4">
                                                        <p className="text-gray-700 leading-relaxed">
                                                            {comment.content}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Auth Overlay for Comments */}
                                            {!user && (
                                                <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-2xl">
                                                    <div className="text-center">
                                                        <Lock className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                                                        <p className="text-sm text-gray-600">
                                                            Masuk untuk melihat
                                                            komentar
                                                        </p>
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>

                            {/* Show More Button */}
                            {comments.length > 3 && (
                                <motion.div
                                    className="text-center"
                                    variants={itemVariants}
                                >
                                    <button
                                        onClick={() =>
                                            setShowAllComments(!showAllComments)
                                        }
                                        className="flex items-center gap-2 mx-auto px-6 py-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-xl transition-all"
                                    >
                                        {showAllComments ? (
                                            <>
                                                <ChevronUp className="w-4 h-4" />
                                                Tampilkan Lebih Sedikit
                                            </>
                                        ) : (
                                            <>
                                                <ChevronDown className="w-4 h-4" />
                                                Tampilkan {comments.length - 3}{" "}
                                                Komentar Lainnya
                                            </>
                                        )}
                                    </button>
                                </motion.div>
                            )}
                        </>
                    ) : (
                        /* Empty State */
                        <motion.div
                            className="text-center py-16"
                            variants={itemVariants}
                        >
                            <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                                <MessageCircle className="w-12 h-12 text-gray-400" />
                            </div>
                            <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                                Belum Ada Komentar
                            </h3>
                            <p className="text-gray-600 max-w-md mx-auto">
                                Jadilah yang pertama memberikan komentar tentang{" "}
                                <span className="font-medium">
                                    {plant.name}
                                </span>
                                .
                            </p>
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
