import { Head, router } from "@inertiajs/react";
import { Event, User, Zone, Comment } from "@/types";
import GuestLayout from "@/Layouts/GuestLayout";
import { motion, AnimatePresence } from "framer-motion";
import {
    Calendar,
    Clock,
    User as UserIcon,
    MessageCircle,
    ArrowLeft,
    ChevronDown,
    ChevronUp,
    LogIn,
    UserPlus,
    BookOpen,
    FileText,
    Quote,
    Send,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { formatDate, formatTime } from "@/lib/utils";
import Button from "@/Components/Button/Button";
import TextareaInput from "@/Components/Input/Textarea";
import NoDataState from "@/Components/State/NoDataState";
import EmptyState from "@/Components/State/EmptyState";

interface EventDetailProps {
    event: Event | null;
    user: User | null;
    zones?: Zone[];
}

export default function EventDetail({ event, user, zones }: EventDetailProps) {
    const [showAllComments, setShowAllComments] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showCommentForm, setShowCommentForm] = useState(false);
    const [newComment, setNewComment] = useState("");
    const [comments, setComments] = useState<Comment[]>(event?.comments || []);
    const commentFormRef = useRef<HTMLDivElement>(null);

    // Update comments when event changes
    useEffect(() => {
        if (event?.comments) {
            setComments(event.comments);
        }
    }, [event?.comments]);

    // Event not found state
    if (!event) {
        return (
            <GuestLayout zones={zones} fullWidth user={user}>
                <Head title="Event Tidak Ditemukan" />
                <div className="min-h-screen flex items-center justify-center p-4">
                    <div className="w-full max-w-7xl">
                        <NoDataState
                            title="Event Tidak Ditemukan"
                            description="Event yang Anda cari tidak tersedia atau telah dihapus."
                            variant="error"
                            size="lg"
                            animated={true}
                            showBackground={true}
                            createAction={() => router.visit("/events")}
                            createText="Kembali ke Events"
                            refreshAction={() => window.location.reload()}
                            refreshText="Muat Ulang"
                        />
                    </div>
                </div>
            </GuestLayout>
        );
    }

    const displayedComments = showAllComments ? comments : comments.slice(0, 3);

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
            commentable_id: event.id,
            commentable_type: "Event",
        };

        // Update UI immediately (optimistic update)
        setComments((prev) => [tempComment, ...prev]);
        setNewComment("");
        setShowCommentForm(false);

        try {
            router.post(
                route("events.comments.store", {
                    event: event.id,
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
                        setShowCommentForm(true);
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
            // Remove temporary comment on error
            setComments((prev) =>
                prev.filter((comment) => comment.id !== tempComment.id)
            );
            setNewComment(newComment); // Restore comment text
            setShowCommentForm(true); // Show form again
            setError("Terjadi kesalahan saat mengirim komentar");
            setIsSubmitting(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            submitComment();
        }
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
            transition: { duration: 0.6 },
        },
    };

    // Enhanced content renderer
    const renderContent = (content: string) => {
        // Split content into paragraphs
        const paragraphs = content.split("\n").filter((p) => p.trim());

        return (
            <div className="space-y-6">
                {paragraphs.map((paragraph, index) => {
                    // Check if paragraph is a quote (starts with > or ")
                    const isQuote =
                        paragraph.trim().startsWith(">") ||
                        paragraph.trim().startsWith('"');
                    // Check if paragraph is a header (starts with #)
                    const isHeader = paragraph.trim().startsWith("#");
                    // Check if paragraph is a list item (starts with - or *)
                    const isList =
                        paragraph.trim().startsWith("-") ||
                        paragraph.trim().startsWith("*");

                    if (isQuote) {
                        return (
                            <motion.blockquote
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="relative bg-gradient-to-r from-emerald-50 to-green-50 border-l-4 border-emerald-400 p-6 rounded-r-2xl shadow-sm"
                            >
                                <Quote className="absolute top-4 right-4 w-6 h-6 text-emerald-300" />
                                <p className="text-emerald-800 font-medium italic text-lg leading-relaxed">
                                    {paragraph.replace(/^[>"]\s*/, "")}
                                </p>
                            </motion.blockquote>
                        );
                    }

                    if (isHeader) {
                        const level = (paragraph.match(/^#+/) || [""])[0]
                            .length;
                        const text = paragraph.replace(/^#+\s*/, "");
                        const HeaderTag = `h${Math.min(
                            level + 2,
                            6
                        )}` as keyof JSX.IntrinsicElements;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-3 mt-8 mb-4"
                            >
                                <BookOpen className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                                <HeaderTag className="text-2xl font-bold text-gray-800 flex-1">
                                    {text}
                                </HeaderTag>
                            </motion.div>
                        );
                    }

                    if (isList) {
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-start gap-3 ml-4"
                            >
                                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-3 flex-shrink-0"></div>
                                <p className="text-gray-700 text-lg leading-relaxed flex-1">
                                    {paragraph.replace(/^[-*]\s*/, "")}
                                </p>
                            </motion.div>
                        );
                    }

                    // Regular paragraph
                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative group"
                        >
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-200 to-green-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <p className="text-gray-700 text-lg leading-relaxed pl-6 group-hover:pl-8 transition-all duration-300">
                                {paragraph}
                            </p>
                        </motion.div>
                    );
                })}
            </div>
        );
    };

    return (
        <GuestLayout
            user={user}
            fullWidth={true}
            showCard={false}
            showHeader={false}
            zones={zones}
        >
            <Head title={`${event.title} - Taman Husada Graha Famili`} />

            <motion.div
                className="min-h-screen bg-gradient-to-br from-emerald-50/30 via-white to-green-50/20"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <div className="container mx-auto px-4 py-8">
                    {/* Back Button */}
                    <motion.div variants={itemVariants} className="mb-6">
                        <Button
                            variant="ghost"
                            size="md"
                            leftIcon={<ArrowLeft />}
                            onClick={() => router.visit("/events")}
                            animateOnHover={true}
                            ripple={true}
                            tooltip="Kembali ke halaman events"
                        >
                            Kembali ke Events
                        </Button>
                    </motion.div>

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Hero Section */}
                        <motion.div
                            variants={itemVariants}
                            className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-100"
                        >
                            {event.thumbnail ? (
                                <div className="relative h-64 lg:h-80">
                                    <img
                                        src={`/storage/images/events/${event.thumbnail}`}
                                        alt={event.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                    <div className="absolute bottom-6 left-6 text-white">
                                        <span className="bg-emerald-600 px-3 py-1 rounded-full text-sm font-medium">
                                            Event
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                <div className="h-64 lg:h-80 bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
                                        <p className="text-lg opacity-75">
                                            Event Thumbnail
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className="p-8">
                                <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
                                    {event.title}
                                </h1>

                                {/* Event Meta */}
                                <div className="flex flex-wrap gap-4 mb-6">
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Calendar className="w-5 h-5 text-emerald-600" />
                                        <span>{formatDate(event.date)}</span>
                                    </div>
                                    {event.time && (
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Clock className="w-5 h-5 text-emerald-600" />
                                            <span>
                                                {formatTime(event.time)}
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <UserIcon className="w-5 h-5 text-emerald-600" />
                                        <span>oleh {event.user.name}</span>
                                    </div>
                                </div>

                                {/* Categories */}
                                {event.tags && event.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {event.tags.map((tag) => (
                                            <span
                                                key={tag.id}
                                                className="bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium border border-emerald-200"
                                            >
                                                {tag.name}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Excerpt */}
                                {event.excerpt && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-gradient-to-r from-emerald-50 to-green-50 border-l-4 border-emerald-400 p-6 rounded-r-2xl mb-8 shadow-sm"
                                    >
                                        <div className="flex items-start gap-3">
                                            <Quote className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                                            <p className="text-emerald-800 font-medium italic text-lg leading-relaxed">
                                                {event.excerpt}
                                            </p>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Enhanced Content Section */}
                                <div className="bg-gray-50/50 rounded-2xl p-8 border border-gray-100">
                                    <div className="flex items-center gap-3 mb-6">
                                        <FileText className="w-6 h-6 text-emerald-600" />
                                        <h2 className="text-2xl font-bold text-gray-800">
                                            Detail Event
                                        </h2>
                                    </div>

                                    {/* Enhanced Content Rendering */}
                                    <div className="prose-custom">
                                        {renderContent(event.content)}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Comments Section */}
                        <motion.div
                            variants={itemVariants}
                            className="bg-white rounded-3xl shadow-xl p-8 border border-emerald-100"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                                    <MessageCircle className="w-6 h-6 text-emerald-600" />
                                    Komentar ({comments.length})
                                </h2>

                                {user && (
                                    <Button
                                        variant="primary"
                                        size="md"
                                        leftIcon={<MessageCircle />}
                                        onClick={() =>
                                            setShowCommentForm(!showCommentForm)
                                        }
                                        animateOnHover={true}
                                        ripple={true}
                                        gradient={true}
                                        tooltip="Tulis komentar baru"
                                    >
                                        Tulis Komentar
                                    </Button>
                                )}
                            </div>

                            {/* Enhanced Comment Form */}
                            <AnimatePresence>
                                {showCommentForm && user && (
                                    <motion.div
                                        ref={commentFormRef}
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="mb-8 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-200"
                                    >
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                                                    <UserIcon className="w-5 h-5 text-emerald-600" />
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-gray-800">
                                                        {user.name}
                                                    </h4>
                                                    <p className="text-sm text-gray-600">
                                                        Menulis komentar...
                                                    </p>
                                                </div>
                                            </div>

                                            <div>
                                                <TextareaInput
                                                    name="content"
                                                    value={newComment}
                                                    onChange={(e) => {
                                                        setNewComment(
                                                            e.target.value
                                                        );
                                                        setError(null);
                                                    }}
                                                    placeholder="Bagikan pendapat Anda tentang event ini..."
                                                    rows={4}
                                                    maxLength={500}
                                                    hint="💡 Ctrl + Enter untuk mengirim komentar"
                                                    className="w-full"
                                                    onKeyDown={handleKeyPress}
                                                />
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <Button
                                                        variant="primary"
                                                        size="md"
                                                        leftIcon={<Send />}
                                                        onClick={submitComment}
                                                        disabled={
                                                            isSubmitting ||
                                                            !newComment.trim() ||
                                                            newComment.length <
                                                                3 ||
                                                            newComment.length >
                                                                500
                                                        }
                                                        loading={isSubmitting}
                                                        loadingText="Mengirim..."
                                                        animateOnHover={true}
                                                        ripple={true}
                                                        gradient={true}
                                                        tooltip="Kirim komentar Anda"
                                                    >
                                                        Kirim Komentar
                                                    </Button>

                                                    <Button
                                                        variant="ghost"
                                                        size="md"
                                                        onClick={() => {
                                                            setShowCommentForm(
                                                                false
                                                            );
                                                            setNewComment("");
                                                            setError(null);
                                                        }}
                                                        animateOnHover={true}
                                                        ripple={true}
                                                        tooltip="Batalkan penulisan"
                                                    >
                                                        Batal
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Login Prompt for Guests */}
                            {!user && (
                                <div className="mb-8">
                                    <EmptyState
                                        title="Login Diperlukan"
                                        description="Masuk terlebih dahulu untuk memberikan komentar dan berinteraksi dengan komunitas"
                                        variant="primary"
                                        size="md"
                                        animated={true}
                                        showBackground={true}
                                        icon={
                                            <MessageCircle className="w-12 h-12 text-emerald-500" />
                                        }
                                        action={
                                            <div className="flex items-center justify-center gap-3">
                                                <Button
                                                    variant="primary"
                                                    size="md"
                                                    leftIcon={<LogIn />}
                                                    onClick={() =>
                                                        router.visit("/login")
                                                    }
                                                    animateOnHover={true}
                                                    ripple={true}
                                                    gradient={true}
                                                    tooltip="Masuk ke akun Anda"
                                                >
                                                    Masuk
                                                </Button>

                                                <Button
                                                    variant="outline"
                                                    size="md"
                                                    leftIcon={<UserPlus />}
                                                    onClick={() =>
                                                        router.visit(
                                                            "/register"
                                                        )
                                                    }
                                                    animateOnHover={true}
                                                    ripple={true}
                                                    tooltip="Buat akun baru"
                                                >
                                                    Daftar
                                                </Button>
                                            </div>
                                        }
                                    />
                                </div>
                            )}

                            {/* Comments List */}
                            {comments.length > 0 ? (
                                <div className="space-y-6">
                                    <AnimatePresence>
                                        {displayedComments.map(
                                            (comment, index) => (
                                                <motion.div
                                                    key={comment.id}
                                                    initial={{
                                                        opacity: 0,
                                                        y: 20,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        y: 0,
                                                    }}
                                                    exit={{
                                                        opacity: 0,
                                                        y: -20,
                                                    }}
                                                    transition={{
                                                        delay: index * 0.1,
                                                    }}
                                                    className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:border-emerald-200 transition-colors"
                                                >
                                                    <div className="flex items-start gap-4">
                                                        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                            <UserIcon className="w-6 h-6 text-emerald-600" />
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-3 mb-2">
                                                                <h4 className="font-semibold text-gray-800">
                                                                    {
                                                                        comment
                                                                            .user
                                                                            .name
                                                                    }
                                                                </h4>
                                                                <span className="text-sm text-gray-500">
                                                                    {formatDate(
                                                                        comment.created_at ||
                                                                            ""
                                                                    )}
                                                                </span>
                                                            </div>
                                                            <p className="text-gray-700 leading-relaxed">
                                                                {
                                                                    comment.content
                                                                }
                                                            </p>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )
                                        )}
                                    </AnimatePresence>

                                    {/* Show More Button */}
                                    {comments.length > 3 && (
                                        <div className="text-center">
                                            <Button
                                                variant="ghost"
                                                size="md"
                                                leftIcon={
                                                    showAllComments ? (
                                                        <ChevronUp />
                                                    ) : (
                                                        <ChevronDown />
                                                    )
                                                }
                                                onClick={() =>
                                                    setShowAllComments(
                                                        !showAllComments
                                                    )
                                                }
                                                animateOnHover={true}
                                                ripple={true}
                                                tooltip={
                                                    showAllComments
                                                        ? "Tampilkan lebih sedikit"
                                                        : "Tampilkan semua komentar"
                                                }
                                            >
                                                {showAllComments
                                                    ? "Tampilkan Lebih Sedikit"
                                                    : `Tampilkan ${
                                                          comments.length - 3
                                                      } Komentar Lainnya`}
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <EmptyState
                                    title="Belum Ada Komentar"
                                    description="Jadilah yang pertama memberikan komentar pada event ini! Bagikan pendapat atau pertanyaan Anda."
                                    variant="default"
                                    size="md"
                                    animated={true}
                                    showBackground={true}
                                    icon={
                                        <MessageCircle className="w-16 h-16 text-gray-400" />
                                    }
                                    action={
                                        user && (
                                            <Button
                                                variant="primary"
                                                size="md"
                                                leftIcon={<MessageCircle />}
                                                onClick={() =>
                                                    setShowCommentForm(true)
                                                }
                                                animateOnHover={true}
                                                ripple={true}
                                                gradient={true}
                                                tooltip="Mulai diskusi dengan komentar pertama"
                                            >
                                                Tulis Komentar Pertama
                                            </Button>
                                        )
                                    }
                                />
                            )}
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </GuestLayout>
    );
}
