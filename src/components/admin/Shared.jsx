import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";

export const Card = ({ children, className = "" }) => (
    <div className={`bg-[var(--dark-800)] border border-[var(--gold-400)]/20 p-6 rounded-none relative overflow-hidden backdrop-blur-sm ${className}`}>
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[var(--gold-400)] opacity-50" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[var(--gold-400)] opacity-50" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[var(--gold-400)] opacity-50" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[var(--gold-400)] opacity-50" />
        {children}
    </div>
);

export const StatCard = ({ title, value, icon: Icon, trend }) => (
    <Card className="hover:border-[var(--gold-400)]/50 transition-colors group">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-[var(--gold-400)] uppercase tracking-wider text-xs font-bold mb-1">{title}</p>
                <h3 className="text-3xl font-[var(--font-display)] text-[var(--cream)]">{value}</h3>
            </div>
            <div className="p-3 bg-[var(--gold-400)]/10 rounded-full group-hover:bg-[var(--gold-400)] group-hover:text-[var(--dark-900)] transition-colors text-[var(--gold-400)]">
                <Icon className="text-xl" />
            </div>
        </div>
        {trend && (
            <div className="mt-4 flex items-center gap-2 text-sm text-[var(--cream)]/60">
                <span className="text-emerald-400">{trend}</span> vs last month
            </div>
        )}
    </Card>
);

export const Modal = ({ isOpen, onClose, title, children }) => (
    <AnimatePresence>
        {isOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                    onClick={onClose}
                />
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="relative w-full max-w-2xl bg-[var(--dark-900)] border border-[var(--gold-400)] overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.1)]"
                >
                    {/* Header */}
                    <div className="px-6 py-4 border-b border-[var(--gold-400)]/20 flex justify-between items-center bg-[var(--dark-800)]/50">
                        <h3 className="text-xl font-[var(--font-display)] text-[var(--gold-400)]">{title}</h3>
                        <button onClick={onClose} className="text-[var(--cream)]/50 hover:text-[var(--gold-400)] transition-colors">
                            <FaTimes />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                        {children}
                    </div>
                </motion.div>
            </div>
        )}
    </AnimatePresence>
);

export const ChartWidget = ({ title, type }) => (
    <Card className="h-full min-h-[300px] flex flex-col">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-[var(--gold-400)] font-[var(--font-display)] text-lg">{title}</h3>
        </div>
        <div className="flex-1 relative w-full flex items-end justify-between gap-1 px-2 border-b border-[var(--gold-400)]/10 pb-4">
            {/* Fake Gold Line Chart */}
            <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                </linearGradient>
                <path
                    d="M0,200 Q150,50 300,150 T600,100"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="2"
                    filter="drop-shadow(0 0 4px #D4AF37)"
                />
                <path
                    d="M0,200 Q150,50 300,150 T600,100 L600,300 L0,300 Z"
                    fill="url(#goldGrad)"
                    stroke="none"
                />
            </svg>
            {/* Grid lines */}
            <div className="absolute inset-0 grid grid-rows-4 pointer-events-none">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="border-t border-[var(--gold-400)]/5 w-full h-full" />
                ))}
            </div>
        </div>
        <div className="mt-4 flex justify-between text-xs text-[var(--cream)]/40 font-mono uppercase">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
        </div>
    </Card>
);

export const Input = ({ label, ...props }) => (
    <div className="mb-4">
        <label className="block text-[var(--gold-400)] text-xs uppercase tracking-wider mb-2">{label}</label>
        <input {...props} className="w-full bg-[var(--dark-900)] border border-[var(--gold-400)]/30 text-[var(--cream)] px-4 py-3 focus:border-[var(--gold-400)] outline-none transition-colors rounded-none" />
    </div>
);

export const TextArea = ({ label, ...props }) => (
    <div className="mb-4">
        <label className="block text-[var(--gold-400)] text-xs uppercase tracking-wider mb-2">{label}</label>
        <textarea {...props} className="w-full bg-[var(--dark-900)] border border-[var(--gold-400)]/30 text-[var(--cream)] px-4 py-3 focus:border-[var(--gold-400)] outline-none transition-colors rounded-none" />
    </div>
);
