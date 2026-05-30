import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Users, FileText, CheckCircle, ShieldAlert } from 'lucide-react';
import api from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalComplaints: 0, activeCases: 0, closedCases: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/dashboard-stats');
        setStats(response.data);
      } catch (error) {
        console.error("Failed to fetch stats", error);
      } finally {
        setLoading(false);
      }
    };
    
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    
    if (!user || user.role !== 'admin') {
      navigate('/login');
    } else {
      fetchStats();
    }
  }, [navigate]);

  const statCards = [
    { title: 'Total Complaints', value: stats.totalComplaints, icon: FileText, color: 'text-blue-400', link: '/admin/complaints' },
    { title: 'Active Cases', value: stats.activeCases, icon: ShieldAlert, color: 'text-yellow-400', link: '/admin/complaints' },
    { title: 'Closed Cases', value: stats.closedCases, icon: CheckCircle, color: 'text-green-400', link: '/admin/complaints' },
    { title: 'Audit Logs', value: 'System', icon: Users, color: 'text-cyan-400', link: '/admin/audit-log' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Admin Dashboard</h1>
          <p className="text-gray-400">System overview and management</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {statCards.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
            className="glass-card p-6 hover:border-blue-500/30 transition-colors"
          >
            <Link to={stat.link} className="block">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-2">{stat.title}</p>
                  {loading ? (
                    <div className="h-8 w-16 bg-gray-800 rounded animate-pulse"></div>
                  ) : (
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                  )}
                </div>
                <div className={`p-4 rounded-lg bg-gray-800/80 ${stat.color} shadow-[0_0_15px_rgba(0,0,0,0.5)]`}>
                  <stat.icon className="w-8 h-8" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-8">
          <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
          <div className="space-y-4">
            <Link to="/admin/complaints" className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg hover:bg-gray-800 transition-colors border border-white/5">
              <div className="flex items-center gap-3">
                <FileText className="text-blue-400 w-5 h-5" />
                <span className="text-white font-medium">Manage Complaints</span>
              </div>
              <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">View All</span>
            </Link>
            <Link to="/admin/audit-log" className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg hover:bg-gray-800 transition-colors border border-white/5">
              <div className="flex items-center gap-3">
                <Users className="text-cyan-400 w-5 h-5" />
                <span className="text-white font-medium">View Audit Logs</span>
              </div>
              <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded">Security</span>
            </Link>
          </div>
        </div>

        <div className="glass-card p-8 flex flex-col justify-center items-center text-center">
          <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mb-4">
            <ShieldAlert className="w-10 h-10 text-blue-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">System Status</h3>
          <p className="text-green-400 font-medium bg-green-500/10 px-4 py-2 rounded-full border border-green-500/20">
            All Systems Operational
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
