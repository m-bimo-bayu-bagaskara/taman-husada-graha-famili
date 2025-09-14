import { User, Clock, Eye, Edit, Trash2, Copy } from "lucide-react";

// Common renderers
export const renderUser = (user: any) => (
    <div className="flex items-center space-x-2">
        <User className="w-4 h-4 text-gray-400" />
        <div>
            <div className="text-sm font-medium text-gray-900">
                {user?.name || "Unknown"}
            </div>
            {user?.email && (
                <div className="text-sm text-gray-500">{user.email}</div>
            )}
        </div>
    </div>
);



export const renderDate = (date: string, time?: string) => {
    try {
        const eventDate = new Date(date);
        const formattedDate = eventDate.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });

        return (
            <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <div className="text-sm text-gray-900">
                    {time ? `${formattedDate} • ${time}` : formattedDate}
                </div>
            </div>
        );
    } catch (error) {
        return date;
    }
};

export const renderStatus = (status: string) => {
    const statusConfig = {
        published: {
            label: "Published",
            className: "bg-green-100 text-green-800",
        },
        draft: {
            label: "Draft",
            className: "bg-gray-100 text-gray-800",
        },
        scheduled: {
            label: "Scheduled",
            className: "bg-blue-100 text-blue-800",
        },
        cancelled: {
            label: "Cancelled",
            className: "bg-red-100 text-red-800",
        },
        completed: {
            label: "Completed",
            className: "bg-purple-100 text-purple-800",
        },
    };

    const config =
        statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;

    return (
        <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}
        >
            {config.label}
        </span>
    );
};

export const renderTitleWithImage = (
    title: string,
    excerpt?: string,
    thumbnail?: string,
    category?: string
) => (
    <div className="flex items-start space-x-3">
        {thumbnail && (
            <img
                src={thumbnail}
                alt={title}
                className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                onError={(e) => {
                    e.currentTarget.style.display = "none";
                }}
            />
        )}
        <div className="min-w-0 flex-1">
            <h4 className="text-sm font-medium text-gray-900 truncate">
                {title}
            </h4>
            {excerpt && (
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {excerpt}
                </p>
            )}
            {category && (
                <span className="inline-flex items-center mt-2 px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                    {category}
                </span>
            )}
        </div>
    </div>
);

// Common actions
export const getCommonActions = (entityName: string = "item") => [
    {
        key: "view",
        label: `View ${entityName}`,
        icon: <Eye className="w-4 h-4" />,
        variant: "primary" as const,
    },
    {
        key: "edit",
        label: `Edit ${entityName}`,
        icon: <Edit className="w-4 h-4" />,
        variant: "secondary" as const,
    },
    {
        key: "duplicate",
        label: `Duplicate ${entityName}`,
        icon: <Copy className="w-4 h-4" />,
        variant: "default" as const,
    },
    {
        key: "delete",
        label: `Delete ${entityName}`,
        icon: <Trash2 className="w-4 h-4" />,
        variant: "danger" as const,
    },
];
