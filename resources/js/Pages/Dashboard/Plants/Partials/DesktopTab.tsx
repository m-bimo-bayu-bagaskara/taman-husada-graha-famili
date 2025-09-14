type Tab = {
    id: string | number;
    color: string;
    icon: React.ReactNode;
    shortName: string;
};

interface DesktopTabsProps {
    tabs: Tab[];
    activeTab: string | number;
    onTabChange: (tabId: string) => void;
}

const DesktopTabs: React.FC<DesktopTabsProps> = ({
    tabs,
    activeTab,
    onTabChange,
}) => (
    <div className="flex bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-emerald-200/30 p-2 overflow-x-auto">
        {tabs.map((tab, index) => (
            <button
                key={tab.id}
                onClick={() => onTabChange(String(tab.id))}
                className={`
                    relative flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm
                    transition-all duration-300 ease-out whitespace-nowrap
                    ${
                        activeTab === tab.id
                            ? `text-${tab.color}-800 bg-gradient-to-r from-${tab.color}-100/80 to-${tab.color}-50/60 shadow-md border border-${tab.color}-300/30 scale-105`
                            : `text-gray-600 hover:text-${tab.color}-700 hover:bg-${tab.color}-50/30`
                    }
                `}
                style={{
                    animationDelay: `${index * 50}ms`,
                }}
            >
                <span
                    className={`transition-transform duration-300 ${
                        activeTab === tab.id
                            ? "scale-110"
                            : "group-hover:scale-110"
                    }`}
                >
                    {tab.icon}
                </span>
                <span>{tab.shortName}</span>

                {/* Active indicator */}
                {activeTab === tab.id && (
                    <div
                        className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-${tab.color}-500 to-${tab.color}-600 rounded-full`}
                    />
                )}
            </button>
        ))}
    </div>
);

export default DesktopTabs;
