// src/pages/Admin.jsx
// Refactored Admin Dashboard - Black & Gold Theme
import { useState, useEffect } from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaChartPie, FaUsers, FaGavel, FaEnvelope, FaBars } from "react-icons/fa";

// Components
import { Sidebar } from "../components/admin/Sidebar";
import { StatCard, ChartWidget, Card } from "../components/admin/Shared";
import { TeamManager } from "../components/admin/TeamManager";
import { CasesManager } from "../components/admin/CasesManager";

// Hooks
import { useAdminData } from "../hooks/useAdminData";
import { INITIAL_MOCK_CASES, INITIAL_MOCK_TEAM } from "../data/mockData";

// Config
const isDevelopment = import.meta.env.DEV || !import.meta.env.VITE_FIREBASE_API_KEY;

export default function Admin({ setUser }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(window.innerWidth < 768);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile && !isSidebarCollapsed) setSidebarCollapsed(true); // Auto-collapse on resize to mobile
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isSidebarCollapsed]);

  // Data Hooks
  const teamData = useAdminData('team', INITIAL_MOCK_TEAM);
  const casesData = useAdminData('cases', INITIAL_MOCK_CASES);

  // Auth Check
  useEffect(() => {
    if (isDevelopment) {
      const devUser = JSON.parse(localStorage.getItem('devUser'));
      if (!devUser) navigate('/login');
      else setCurrentUser(devUser);
    } else {
      const unsubscribe = auth.onAuthStateChanged(user => {
        if (!user) navigate('/login');
        else setCurrentUser(user);
      });
      return () => unsubscribe();
    }
  }, [navigate]);

  const handleLogout = async () => {
    if (isDevelopment) localStorage.removeItem('devUser');
    else await signOut(auth);
    if (setUser) setUser(null);
    navigate('/login');
  };

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-[var(--dark-900)] text-[var(--cream)] font-[var(--font-body)] flex overflow-hidden">

      <Sidebar
        active={activeTab}
        setActive={setActiveTab}
        logout={handleLogout}
        user={currentUser}
        isCollapsed={isSidebarCollapsed}
        toggleSidebar={() => setSidebarCollapsed(!isSidebarCollapsed)}
        isMobile={isMobile}
        closeMobile={() => setSidebarCollapsed(true)}
      />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${isSidebarCollapsed ? (isMobile ? 'ml-0' : 'md:ml-20') : (isMobile ? 'ml-0' : 'md:ml-64')
          }`}
      >
        {/* Top Bar */}
        <header className="h-20 bg-[var(--dark-900)]/95 backdrop-blur border-b border-[var(--gold-400)]/20 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarCollapsed(!isSidebarCollapsed)}
              className="text-[var(--gold-400)] hover:text-[var(--cream)] transition-colors text-xl p-2"
            >
              <FaBars />
            </button>

            <h2 className="text-xl font-[var(--font-display)] text-[var(--cream)] tracking-wider hidden sm:block">
              {activeTab === 'dashboard' ? 'Overview' :
                activeTab === 'team' ? 'Team Management' :
                  activeTab === 'cases' ? 'Case Studies' :
                    activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-[var(--gold-400)] uppercase tracking-wider">Current User</p>
              <p className="text-sm font-bold">{currentUser.displayName || 'Admin'}</p>
            </div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">

              {activeTab === 'dashboard' && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Total Revenue" value="N/A" icon={FaChartPie} />
                    <StatCard title="Active Cases" value={casesData.data.length.toString()} icon={FaGavel} trend="+5%" />
                    <StatCard title="Team Members" value={teamData.data.length.toString()} icon={FaUsers} />
                    <StatCard title="Messages" value="0" icon={FaEnvelope} />
                  </div>

                  {/* Charts Area */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-96">
                    <ChartWidget title="Engagement Overview" />
                    <ChartWidget title="Traffic Sources" />
                  </div>
                </motion.div>
              )}

              {activeTab === 'team' && (
                <motion.div key="team" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <TeamManager {...teamData} />
                </motion.div>
              )}

              {activeTab === 'cases' && (
                <motion.div key="cases" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <CasesManager {...casesData} />
                </motion.div>
              )}

              {activeTab === 'messages' && (
                <motion.div key="messages" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <Card className="text-center py-20 opacity-60">
                    <FaEnvelope className="text-4xl mx-auto mb-4 text-[var(--gold-400)]" />
                    <h3 className="text-xl">Message Center</h3>
                    <p>No new messages available.</p>
                  </Card>
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <Card className="p-8">
                    <h3 className="text-xl font-[var(--font-display)] text-[var(--gold-400)] mb-6">System Configuration</h3>

                    <div className="space-y-6">
                      <div className="border-b border-[var(--gold-400)]/20 pb-6">
                        <h4 className="text-[var(--cream)] font-semibold mb-2">Development Data Control</h4>
                        <p className="text-sm text-[var(--cream)] opacity-60 mb-4">
                          This option resets your local browser storage to the latest default data provided by the developers.
                          Use this if you don't see the new Case Studies appearing in the dashboard.
                          <br /><strong className="text-red-400">Warning: Any manual changes you made in the Admin panel will be lost.</strong>
                        </p>
                        <button
                          onClick={() => {
                            if (window.confirm('Are you sure? This will delete all local changes and restore default data.')) {
                              localStorage.removeItem('admin_cases');
                              localStorage.removeItem('admin_team');
                              window.location.reload();
                            }
                          }}
                          className="px-4 py-2 border border-red-500 text-red-400 rounded hover:bg-red-500/10 transition-colors pointer-events-auto cursor-pointer"
                          style={{ cursor: 'pointer' }}
                        >
                          Reset Database to Defaults
                        </button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}