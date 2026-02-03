import { FaChartPie, FaUsers, FaGavel, FaEnvelope, FaCog, FaSignOutAlt, FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export const Sidebar = ({ active, setActive, logout, user, isCollapsed, toggleSidebar, isMobile, closeMobile }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: FaChartPie },
        { id: 'team', label: 'Team', icon: FaUsers },
        { id: 'cases', label: 'Cases', icon: FaGavel },
        { id: 'messages', label: 'Messages', icon: FaEnvelope },
        { id: 'settings', label: 'Settings', icon: FaCog },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            {isMobile && !isCollapsed && (
                <div
                    className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm"
                    onClick={closeMobile}
                />
            )}

            <motion.div
                className={`fixed inset-y-0 left-0 bg-[var(--dark-900)] border-r border-[var(--gold-400)]/30 z-50 flex flex-col transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'
                    } ${isMobile && isCollapsed ? '-translate-x-full' : 'translate-x-0'}`}
            >
                {/* Header */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-[var(--gold-400)]/20">
                    {!isCollapsed ? (
                        <h1 className="text-xl font-bold font-[var(--font-display)] text-[var(--gold-400)] tracking-wider">
                            REGAL<span className="text-[var(--cream)]">ADMIN</span>
                        </h1>
                    ) : (
                        <h1 className="text-2xl font-bold font-[var(--font-display)] mx-auto text-[var(--gold-400)]">RA</h1>
                    )}
                    {isMobile && (
                        <button onClick={closeMobile} className="text-[var(--gold-400)]">
                            <FaTimes />
                        </button>
                    )}
                </div>

                {/* Navigation */}
                <nav className="flex-1 py-8 px-3 space-y-2 overflow-y-auto">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => { setActive(item.id); if (isMobile) closeMobile(); }}
                            className={`w-full flex items-center gap-4 px-3 py-3 rounded-lg transition-all duration-300 relative group ${active === item.id
                                    ? 'bg-[var(--gold-400)] text-[var(--dark-900)] font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                                    : 'text-[var(--cream)]/60 hover:text-[var(--gold-400)] hover:bg-[var(--gold-400)]/10'
                                } ${isCollapsed ? 'justify-center' : ''}`}
                        >
                            <item.icon className="text-xl shrink-0" />

                            {!isCollapsed && (
                                <span className="font-medium tracking-wide whitespace-nowrap">{item.label}</span>
                            )}

                            {/* Tooltip for collapsed mode */}
                            {isCollapsed && (
                                <div className="absolute left-full ml-4 px-3 py-1 bg-[var(--gold-400)] text-[var(--dark-900)] text-sm font-bold rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                                    {item.label}
                                    {/* Triangle */}
                                    <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-[var(--gold-400)] rotate-45" />
                                </div>
                            )}
                        </button>
                    ))}
                </nav>

                {/* Footer */}
                <div className="p-4 border-t border-[var(--gold-400)]/20 bg-[var(--dark-800)]/50">
                    <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
                        <div className="w-10 h-10 rounded-full border border-[var(--gold-400)] p-0.5 shrink-0">
                            {user?.photoURL ? (
                                <img src={user.photoURL} alt="User" className="w-full h-full rounded-full object-cover" />
                            ) : (
                                <div className="w-full h-full rounded-full bg-[var(--gold-400)]/20 flex items-center justify-center text-[var(--gold-400)] font-bold">
                                    {user?.email?.[0].toUpperCase()}
                                </div>
                            )}
                        </div>

                        {!isCollapsed && (
                            <div className="flex-1 min-w-0">
                                <p className="text-[var(--cream)] font-bold text-sm truncate">{user?.displayName || 'Admin'}</p>
                                <p className="text-[var(--cream)]/40 text-xs truncate">{user?.email}</p>
                            </div>
                        )}

                        {!isCollapsed && (
                            <button onClick={logout} className="text-[var(--gold-400)] hover:text-red-400 transition-colors">
                                <FaSignOutAlt />
                            </button>
                        )}
                    </div>
                    {isCollapsed && (
                        <button onClick={logout} className="w-full mt-4 flex justify-center text-[var(--gold-400)] hover:text-red-400">
                            <FaSignOutAlt />
                        </button>
                    )}
                </div>
            </motion.div>
        </>
    );
};
