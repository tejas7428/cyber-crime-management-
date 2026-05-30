import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Activity, FileText } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../../services/api';

const AuditLog = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await api.get('/admin/audit-log');
        setLogs(response.data);
      } catch (error) {
        toast.error('Failed to load audit logs');
      } finally {
        setLoading(false);
      }
    };
    
    fetchLogs();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Shield className="text-cyan-400" /> System Audit Logs
        </h1>
        <p className="text-gray-400">Chronological record of system activities and status changes</p>
      </div>

      <div className="glass-card p-6">
        {loading ? (
          <div className="text-center p-8 text-gray-400">Loading secure logs...</div>
        ) : logs.length === 0 ? (
          <div className="text-center p-8 text-gray-400">No logs recorded yet.</div>
        ) : (
          <div className="relative border-l border-white/10 ml-4 space-y-6">
            {logs.map((log: any, idx: number) => (
              <motion.div 
                key={log.AuditID}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(idx * 0.05, 1) }}
                className="relative pl-8"
              >
                {/* Icon marker */}
                <div className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-gray-800 border border-white/20 flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                  {log.Action.includes('assigned') ? (
                    <Activity className="w-4 h-4 text-blue-400" />
                  ) : log.Action.includes('status') ? (
                    <FileText className="w-4 h-4 text-green-400" />
                  ) : (
                    <Shield className="w-4 h-4 text-cyan-400" />
                  )}
                </div>

                <div className="bg-gray-900/50 rounded-lg p-5 border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                    <p className="text-white font-medium text-lg leading-tight">{log.Action}</p>
                    <span className="text-xs text-gray-500 font-mono flex items-center gap-1 shrink-0 bg-gray-800 px-2 py-1 rounded">
                      <Clock className="w-3 h-3" />
                      {new Date(log.ActionDate).toLocaleString()}
                    </span>
                  </div>
                  <div className="text-sm text-gray-400 font-mono">
                    Case Reference ID: <span className="text-cyan-400">#{log.CaseID}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AuditLog;
