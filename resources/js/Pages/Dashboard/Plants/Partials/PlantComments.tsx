"use client";

import { useState } from "react";
import { MessageSquare, Clock, User, Filter } from "lucide-react";
import { Plant, Comment } from "@/types";

interface PlantCommentsProps {
    plant: Plant;
    comments?: Comment[];
}

export default function PlantComments({
    plant,
    comments = [],
}: PlantCommentsProps) {
    const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

    const formatCommentDate = (dateString: string) => {
        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return "waktu tidak valid";
            return date.toLocaleDateString("id-ID", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
            });
        } catch (error) {
            return "waktu tidak valid";
        }
    };

    const sortedComments = [...comments].sort((a, b) => {
        const dateA = new Date(a.created_at ?? "").getTime();
        const dateB = new Date(b.created_at ?? "").getTime();
        return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

    const toggleSortOrder = () => {
        setSortOrder(sortOrder === "newest" ? "oldest" : "newest");
    };

    return (
        <div className="p-6 lg:p-8">
            {/* Nature-themed decorative elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-8 right-12 w-24 h-24 bg-indigo-100/40 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute bottom-16 left-16 w-20 h-20 bg-violet-100/50 rounded-full blur-lg animate-pulse delay-1000"></div>
                <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-purple-100/60 rounded-full blur-md animate-pulse delay-500"></div>
            </div>

            <div className="relative">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="relative">
                        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-xl">
                            <MessageSquare className="w-8 h-8 text-white" />
                        </div>
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-xs font-bold text-indigo-600">
                                {comments.length}
                            </span>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-700 via-purple-600 to-violet-600 bg-clip-text text-transparent">
                            Komentar Pengguna
                        </h3>
                        <p className="text-gray-600">
                            Daftar komentar pengguna tentang{" "}
                            <span className="font-medium">{plant.name}</span>
                        </p>
                    </div>
                </div>

                {/* Comments List */}
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h4 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-indigo-600" />
                            <span>Komentar ({comments.length})</span>
                        </h4>

                        {comments.length > 0 && (
                            <button
                                onClick={toggleSortOrder}
                                className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-indigo-200 text-indigo-700 hover:bg-indigo-50 transition-colors shadow-sm"
                            >
                                <Filter className="w-4 h-4" />
                                <span>
                                    {sortOrder === "newest"
                                        ? "Terbaru dulu"
                                        : "Terlama dulu"}
                                </span>
                            </button>
                        )}
                    </div>

                    {comments.length === 0 ? (
                        <div className="bg-indigo-50/50 rounded-2xl p-8 text-center border border-indigo-100">
                            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MessageSquare className="w-10 h-10 text-indigo-400" />
                            </div>
                            <h5 className="text-lg font-medium text-gray-800 mb-2">
                                Belum Ada Komentar
                            </h5>
                            <p className="text-gray-600 max-w-md mx-auto">
                                Belum ada pengguna yang memberikan komentar
                                untuk tanaman ini.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {sortedComments.map((comment, index) => (
                                <div
                                    key={comment.id}
                                    className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-5 transition-all hover:shadow-md animate-in fade-in-50"
                                    style={{
                                        animationDelay: `${index * 100}ms`,
                                    }}
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold shadow-sm">
                                                {comment.user.image ? (
                                                    <img
                                                        src={
                                                            comment.user
                                                                .image ||
                                                            "/placeholder.svg"
                                                        }
                                                        alt={comment.user.name}
                                                        className="w-full h-full object-cover rounded-full"
                                                    />
                                                ) : (
                                                    <User className="w-5 h-5" />
                                                )}
                                            </div>
                                            <div>
                                                <h5 className="font-semibold text-gray-800">
                                                    {comment.user.name}
                                                </h5>
                                                <div className="flex items-center text-xs text-gray-500">
                                                    <Clock className="w-3 h-3 mr-1" />
                                                    <span>
                                                        {formatCommentDate(
                                                            comment.created_at ??
                                                                ""
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-xs text-gray-500 px-2 py-1 bg-indigo-50 rounded-full">
                                            ID: {comment.id}
                                        </div>
                                    </div>
                                    <div className="pl-12 sm:pl-14 text-gray-700 whitespace-pre-line">
                                        {comment.content}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Stats Summary */}
                {comments.length > 0 && (
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-white rounded-xl p-4 border border-indigo-100 shadow-sm">
                            <h5 className="text-sm font-medium text-gray-500 mb-1">
                                Total Komentar
                            </h5>
                            <p className="text-2xl font-bold text-indigo-700">
                                {comments.length}
                            </p>
                        </div>
                        <div className="bg-white rounded-xl p-4 border border-indigo-100 shadow-sm">
                            <h5 className="text-sm font-medium text-gray-500 mb-1">
                                Komentar Terbaru
                            </h5>
                            <p className="text-lg font-semibold text-indigo-700">
                                {comments.length > 0
                                    ? formatCommentDate(
                                          sortedComments[0].created_at ?? ""
                                      )
                                    : "-"}
                            </p>
                        </div>
                        <div className="bg-white rounded-xl p-4 border border-indigo-100 shadow-sm">
                            <h5 className="text-sm font-medium text-gray-500 mb-1">
                                Pengguna Unik
                            </h5>
                            <p className="text-2xl font-bold text-indigo-700">
                                {new Set(comments.map((c) => c.user.id)).size}
                            </p>
                        </div>
                        <div className="bg-white rounded-xl p-4 border border-indigo-100 shadow-sm">
                            <h5 className="text-sm font-medium text-gray-500 mb-1">
                                Rata-rata Panjang
                            </h5>
                            <p className="text-2xl font-bold text-indigo-700">
                                {comments.length > 0
                                    ? Math.round(
                                          comments.reduce(
                                              (sum, comment) =>
                                                  sum + comment.content.length,
                                              0
                                          ) / comments.length
                                      )
                                    : 0}{" "}
                                karakter
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
