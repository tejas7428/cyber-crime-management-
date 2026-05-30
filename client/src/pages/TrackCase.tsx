import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { Search, Activity, Calendar, FileText, User } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../services/api';

const TrackCase = () => {
  const { id } = useParams();
  const [searchId, setSearchId] = useState(id || '');
  const [caseData, setCaseData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchId) return;

    setLoading(true);
    setCaseData(null);
    try {
      const response = await api.get(`/case/${searchId}`);
      setCaseData(response.data);
      // Update URL without reloading
      navigate(`/track-case/${searchId}`, { replace: true });
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Case not found');
    } finally {
      setLoading(false);
    }
  };

  // Auto search if ID is in URL
  useEffect(() => {
    if (id) {
      handleSearch();
    }
  }, [id]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-white mb-2">Track Case Status</h1>
        <p className="text-gray-400">Enter your Complaint ID or Case ID to track live updates</p>
      </div>

      {/* Search Bar */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 mb-12"
      >
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input 
              type="text" 
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="input-field pl-12 h-14 text-lg"
              placeholder="Enter tracking ID (e.g., 1024)"
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary h-14 px-8 min-w-[150px] flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              'Track'
            )}
          </button>
        </form>
      </motion.div>

      {/* Results */}
      {caseData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Case Details Card */}
          <div className="glass-card p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-6 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
                  <Activity className="text-blue-400" /> Case Details
                </h2>
                <p className="text-gray-400">Tracking ID: #{searchId}</p>
              </div>
              <div className="mt-4 md:mt-0">
                <span className={`px-4 py-2 rounded-full text-sm font-bold border ${
                  caseData.CaseStatus === 'Closed' ? 'bg-green-500/10 text-green-400 border-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 
                  'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                }`}>
                  Status: {caseData.CaseStatus || 'Pending'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 flex items-center gap-2 mb-1"><FileText className="w-4 h-4" /> Complaint Type</p>
                  <p className="text-white font-medium">{caseData.ComplaintType}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 flex items-center gap-2 mb-1"><Calendar className="w-4 h-4" /> Date Filed</p>
                  <p className="text-white font-medium">{new Date(caseData.DateFiled).toLocaleString()}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 flex items-center gap-2 mb-1"><User className="w-4 h-4" /> Assigned Officer ID</p>
                <p className="text-white font-medium">{caseData.OfficerID ? `#${caseData.OfficerID}` : 'Not Assigned Yet'}</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold text-white mb-8 border-b border-white/10 pb-4">Status Timeline</h3>
            
            <div className="relative border-l border-blue-500/30 ml-3 space-y-8">
              {caseData.statusHistory && caseData.statusHistory.length > 0 ? (
                caseData.statusHistory.map((status: any, idx: number) => (
                  <motion.div 
                    key={status.StatusID}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative pl-8"
                  >
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-[#1E293B] shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                    <div className="bg-gray-900/50 rounded-lg p-4 border border-white/5 hover:border-blue-500/30 transition-colors">
                      <p className="text-white font-medium mb-1">{status.StatusText}</p>
                      <p className="text-xs text-gray-400 font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(status.UpdateDate).toLocaleString()}
                      </p>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="pl-8">
                  <p className="text-gray-400">No status updates yet. The case is under initial review.</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// Also import Clock
import { Clock } from 'lucide-react';

export default TrackCase;
