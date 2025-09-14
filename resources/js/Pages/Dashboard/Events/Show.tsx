import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Event, Comment, Tag } from "@/types";
import {
    Calendar,
    User as UserIcon,
    MessageSquare,
    Mail,
    CheckCircle2,
    Edit3,
    Info,
    Tag as TagIcon,
    ChevronLeft,
    Eye,
    Share2,
    BookOpen,
    CalendarDays,
    Timer,
} from "lucide-react";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { formatDate } from "@/lib/utils";
import { Button } from "@/Components/Button";
import { Header } from "@/Components/Header";

// Enhanced components
const MetricCard = ({
    icon,
    label,
    value,
    color = "emerald",
    description,
}: {
    icon: React.ReactNode;
    label: string;
    value: React.ReactNode;
    color?: "emerald" | "blue" | "purple" | "orange" | "pink";
    description?: string;
}) => {
    const colorClasses = {
        emerald: {
            bg: "bg-gradient-to-br from-emerald-500 to-green-600",
            light: "bg-emerald-50",
            text: "text-emerald-700",
            icon: "text-white",
        },
        blue: {
            bg: "bg-gradient-to-br from-blue-500 to-indigo-600",
            light: "bg-blue-50",
            text: "text-blue-700",
            icon: "text-white",
        },
        purple: {
            bg: "bg-gradient-to-br from-purple-500 to-violet-600",
            light: "bg-purple-50",
            text: "text-purple-700",
            icon: "text-white",
        },
        orange: {
            bg: "bg-gradient-to-br from-orange-500 to-red-600",
            light: "bg-orange-50",
            text: "text-orange-700",
            icon: "text-white",
        },
        pink: {
            bg: "bg-gradient-to-br from-pink-500 to-rose-600",
            light: "bg-pink-50",
            text: "text-pink-700",
            icon: "text-white",
        },
    };

    const colors = colorClasses[color];

    return (
        <motion.div
            className={`relative ${colors.light} rounded-2xl p-6 border border-white/20 shadow-lg backdrop-blur-sm hover:shadow-xl transition-all duration-300`}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            <div className="flex items-start justify-between mb-4">
                <div
                    className={`${colors.bg} w-12 h-12 rounded-xl flex items-center justify-center shadow-lg`}
                >
                    <div className={colors.icon}>{icon}</div>
                </div>
                <motion.div
                    className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full"
                    animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                    }}
                />
            </div>
            <div
                className={`${colors.text} font-medium text-sm mb-1 uppercase tracking-wide`}
            >
                {label}
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
            {description && (
                <div className="text-sm text-gray-600">{description}</div>
            )}
        </motion.div>
    );
};

const StatusBadge = ({ status }: { status: string }) => {
    const getStatusConfig = (status: string) => {
        switch (status.toLowerCase()) {
            case "published":
                return {
                    bg: "bg-gradient-to-r from-emerald-500 to-green-600",
                    text: "text-white",
                    icon: <CheckCircle2 className="w-4 h-4" />,
                    label: "Published",
                    glow: "shadow-emerald-500/25",
                };
            case "draft":
                return {
                    bg: "bg-gradient-to-r from-amber-500 to-orange-600",
                    text: "text-white",
                    icon: <Edit3 className="w-4 h-4" />,
                    label: "Draft",
                    glow: "shadow-amber-500/25",
                };
            default:
                return {
                    bg: "bg-gradient-to-r from-gray-500 to-gray-600",
                    text: "text-white",
                    icon: <Info className="w-4 h-4" />,
                    label: status,
                    glow: "shadow-gray-500/25",
                };
        }
    };

    const config = getStatusConfig(status);

    return (
        <motion.div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${config.bg} ${config.text} font-semibold text-sm shadow-lg ${config.glow}`}
            whileHover={{ scale: 1.05 }}
            animate={{
                boxShadow: [
                    "0 4px 20px rgba(16, 185, 129, 0.2)",
                    "0 4px 30px rgba(16, 185, 129, 0.4)",
                    "0 4px 20px rgba(16, 185, 129, 0.2)",
                ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
        >
            {config.icon}
            {config.label}
        </motion.div>
    );
};

const TagBadge = ({ tag }: { tag: Tag }) => (
    <motion.span
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 rounded-full text-sm font-medium border border-indigo-200/50 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
    >
        <TagIcon className="w-3 h-3" />
        {tag.name}
    </motion.span>
);

const SectionCard = ({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}) => (
    <motion.div
        className={`bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
    >
        {children}
    </motion.div>
);

export default function EventShow({ event }: { event: Event }) {
    const [showAllComments, setShowAllComments] = useState(false);
    const displayedComments = showAllComments
        ? event.comments || []
        : (event.comments || []).slice(0, 3);

    const isUpcoming = (date: string) => {
        return new Date(date) >= new Date();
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
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6 },
        },
    };

    return (
        <AuthenticatedLayout title={event.title}>
            <Head title={event.title} />

            {/* Modern gradient background */}
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 relative">
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-indigo-200/20 rounded-full blur-3xl"
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 180, 360],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />
                    <motion.div
                        className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-emerald-200/20 to-green-200/20 rounded-full blur-3xl"
                        animate={{
                            scale: [1, 1.3, 1],
                            rotate: [0, -180, -360],
                        }}
                        transition={{
                            duration: 25,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />
                </div>

                <div className="relative z-10">
                    <motion.div
                        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* Header */}
                        <motion.div variants={itemVariants} className="mb-8">
                            <Breadcrumb
                                items={[
                                    {
                                        label: "Events Management",
                                        href: route("events.index"),
                                    },
                                    { label: event.title },
                                ]}
                            />
                            <Header
                                title={event.title}
                                description="Manage your event details, comments, and more."
                                icon={
                                    <Calendar className="w-8 h-8 text-white-600" />
                                }
                                actions={[
                                    {
                                        label: "Back to Events",
                                        href: route("events.index"),
                                        icon: (
                                            <ChevronLeft className="w-4 h-4" />
                                        ),
                                    },
                                ]}
                            />
                        </motion.div>

                        {/* Hero Section */}
                        <motion.div variants={itemVariants} className="mb-8">
                            <SectionCard className="overflow-hidden">
                                {event.thumbnail ? (
                                    <div className="relative">
                                        <img
                                            src={`/storage/images/events/${event.thumbnail}`}
                                            alt={event.title}
                                            className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                                        {/* Hero Content Overlay */}
                                        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                            <div className="flex flex-wrap items-center gap-3 mb-4">
                                                <StatusBadge
                                                    status={event.status}
                                                />
                                                {isUpcoming(event.date) && (
                                                    <motion.div
                                                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full text-sm font-semibold shadow-lg"
                                                        animate={{
                                                            scale: [1, 1.05, 1],
                                                        }}
                                                        transition={{
                                                            duration: 2,
                                                            repeat: Infinity,
                                                        }}
                                                    >
                                                        <Calendar className="w-4 h-4" />
                                                        Upcoming Event
                                                    </motion.div>
                                                )}
                                                {event.category && (
                                                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium">
                                                        <TagIcon className="w-4 h-4" />
                                                        {event.category.name}
                                                    </div>
                                                )}
                                            </div>

                                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                                                {event.title}
                                            </h1>

                                            {event.excerpt && (
                                                <p className="text-lg text-white/90 leading-relaxed max-w-3xl">
                                                    {event.excerpt}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="p-8 sm:p-12 text-center bg-gradient-to-br from-emerald-50 to-blue-50">
                                        <motion.div
                                            animate={{ y: [0, -10, 0] }}
                                            transition={{
                                                duration: 3,
                                                repeat: Infinity,
                                            }}
                                        >
                                            <Calendar className="w-24 h-24 text-emerald-500 mx-auto mb-6" />
                                        </motion.div>
                                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                                            {event.title}
                                        </h1>
                                        <div className="flex justify-center">
                                            <StatusBadge
                                                status={event.status}
                                            />
                                        </div>
                                    </div>
                                )}
                            </SectionCard>
                        </motion.div>

                        {/* Event Details Cards */}
                        <motion.div variants={itemVariants} className="mb-8">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <MetricCard
                                    icon={<CalendarDays className="w-6 h-6" />}
                                    label="Event Date"
                                    value={formatDate(event.date)}
                                    color="emerald"
                                    description="When it happens"
                                />
                                {event.time && (
                                    <MetricCard
                                        icon={<Timer className="w-6 h-6" />}
                                        label="Time"
                                        value={event.time}
                                        color="blue"
                                        description="Start time"
                                    />
                                )}
                                <MetricCard
                                    icon={<MessageSquare className="w-6 h-6" />}
                                    label="Comments"
                                    value={event.comments?.length || 0}
                                    color="purple"
                                    description="Community feedback"
                                />
                                <MetricCard
                                    icon={<Eye className="w-6 h-6" />}
                                    label="Status"
                                    value={
                                        event.status === "published"
                                            ? "Live"
                                            : "Draft"
                                    }
                                    color="orange"
                                    description="Current state"
                                />
                            </div>
                        </motion.div>

                        {/* Tags Section */}
                        {event.tags && event.tags.length > 0 && (
                            <motion.div
                                variants={itemVariants}
                                className="mb-8"
                            >
                                <SectionCard className="p-6 sm:p-8">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                                            <TagIcon className="w-4 h-4 text-white" />
                                        </div>
                                        <h2 className="text-xl font-bold text-gray-900">
                                            Event Tags
                                        </h2>
                                    </div>
                                    <div className="flex flex-wrap gap-3">
                                        {event.tags.map((tag) => (
                                            <TagBadge key={tag.id} tag={tag} />
                                        ))}
                                    </div>
                                </SectionCard>
                            </motion.div>
                        )}

                        {/* Event Creator */}
                        <motion.div variants={itemVariants} className="mb-8">
                            <SectionCard className="p-6 sm:p-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
                                        <UserIcon className="w-4 h-4 text-white" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">
                                        Event Creator
                                    </h2>
                                </div>

                                <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-gray-50 to-emerald-50/50 rounded-2xl border border-emerald-100/50">
                                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                                        <UserIcon className="w-8 h-8 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">
                                            {event.user?.name}
                                        </h3>
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Mail className="w-4 h-4" />
                                            <span className="text-sm">
                                                {event.user?.email}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </SectionCard>
                        </motion.div>

                        {/* Event Description */}
                        <motion.div variants={itemVariants} className="mb-8">
                            <SectionCard className="p-6 sm:p-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                                        <BookOpen className="w-4 h-4 text-white" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">
                                        Event Description
                                    </h2>
                                </div>

                                {event.excerpt && (
                                    <div className="relative mb-6">
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full"></div>
                                        <blockquote className="pl-6 text-lg text-gray-700 italic font-medium leading-relaxed bg-gradient-to-r from-blue-50 to-indigo-50/50 p-6 rounded-2xl border border-blue-100/50">
                                            "{event.excerpt}"
                                        </blockquote>
                                    </div>
                                )}

                                <div className="prose prose-lg max-w-none">
                                    <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                                        {event.content}
                                    </div>
                                </div>
                            </SectionCard>
                        </motion.div>

                        {/* Comments Section */}
                        <motion.div variants={itemVariants}>
                            <SectionCard className="p-6 sm:p-8">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                                            <MessageSquare className="w-4 h-4 text-white" />
                                        </div>
                                        <h2 className="text-xl font-bold text-gray-900">
                                            Comments
                                        </h2>
                                    </div>
                                    <div className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-4 py-2 rounded-xl font-bold border border-purple-200/50">
                                        {event.comments?.length || 0}{" "}
                                        {(event.comments?.length || 0) === 1
                                            ? "Comment"
                                            : "Comments"}
                                    </div>
                                </div>

                                {event.comments && event.comments.length > 0 ? (
                                    <div className="space-y-4">
                                        <AnimatePresence>
                                            {displayedComments.map(
                                                (
                                                    comment: Comment,
                                                    index: number
                                                ) => (
                                                    <motion.div
                                                        key={comment.id}
                                                        className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-r from-gray-50 to-purple-50/30 border border-purple-100/50 hover:border-purple-200/50 transition-all duration-300"
                                                        initial={{
                                                            opacity: 0,
                                                            x: -20,
                                                        }}
                                                        animate={{
                                                            opacity: 1,
                                                            x: 0,
                                                        }}
                                                        transition={{
                                                            delay: index * 0.1,
                                                        }}
                                                        whileHover={{ y: -2 }}
                                                    >
                                                        <div className="flex-shrink-0">
                                                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
                                                                <UserIcon className="w-6 h-6 text-white" />
                                                            </div>
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-3 mb-2">
                                                                <span className="font-bold text-gray-900">
                                                                    {
                                                                        comment
                                                                            .user
                                                                            ?.name
                                                                    }
                                                                </span>
                                                                <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm">
                                                                    {comment.created_at &&
                                                                        new Date(
                                                                            comment.created_at
                                                                        ).toLocaleDateString(
                                                                            "en-US",
                                                                            {
                                                                                year: "numeric",
                                                                                month: "short",
                                                                                day: "numeric",
                                                                            }
                                                                        )}
                                                                </span>
                                                            </div>
                                                            <p className="text-gray-700 leading-relaxed bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                                                {
                                                                    comment.content
                                                                }
                                                            </p>
                                                        </div>
                                                    </motion.div>
                                                )
                                            )}
                                        </AnimatePresence>

                                        {event.comments.length > 3 && (
                                            <div className="text-center pt-4">
                                                <Button
                                                    variant="outline"
                                                    onClick={() =>
                                                        setShowAllComments(
                                                            !showAllComments
                                                        )
                                                    }
                                                    className="shadow-sm hover:shadow-md"
                                                >
                                                    {showAllComments
                                                        ? `Show Less`
                                                        : `Show All ${event.comments.length} Comments`}
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="text-center py-12">
                                        <motion.div
                                            animate={{ y: [0, -10, 0] }}
                                            transition={{
                                                duration: 3,
                                                repeat: Infinity,
                                            }}
                                        >
                                            <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                        </motion.div>
                                        <h3 className="text-lg font-semibold text-gray-600 mb-2">
                                            No Comments Yet
                                        </h3>
                                        <p className="text-gray-500">
                                            Be the first to share your thoughts
                                            about this event!
                                        </p>
                                    </div>
                                )}
                            </SectionCard>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
