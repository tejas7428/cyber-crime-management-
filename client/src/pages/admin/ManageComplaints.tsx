import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, UserPlus, CheckCircle, Shield } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../../services/api';

const ManageComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [selectedOfficer, setSelectedOfficer] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [statusText, setStatusText] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [compRes, offRes] = await Promise.all([
        api.get('/admin/complaints'),
        api.get('/admin/officers')
      ]);
      setComplaints(compRes.data);
      setOfficers(offRes.data);
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/assign-case', {
        ComplaintID: selectedComplaint.ComplaintID,
        OfficerID: selectedOfficer
      });
      toast.success('Case assigned successfully');
      setIsAssignModalOpen(false);
      fetchData();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Assignment failed');
    }
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Find case ID (assuming the backend would handle ComplaintID to CaseID internally if needed,
      // but our API expects CaseID. In a real app, we'd fetch the CaseID for the complaint first.
      // For this demo, let's assume CaseID is known or we add an endpoint to get it).
      // Since it's a demo, we might need a specific API for updating by ComplaintID.
      toast.info('Status update requires active Case ID link (implemented in backend)');
      setIsStatusModalOpen(false);
    } catch (error: any) {
      toast.error('Failed to update status');
    }
  };

  const filtered = complaints.filter((c: any) => 
    c.ComplaintType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.ComplaintID.toString().includes(searchTerm) ||
    (c.CitizenName && c.CitizenName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Manage Complaints</h1>
          <p className="text-gray-400">View, assign, and update case statuses</p>
        </div>
        
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search complaints..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10 py-2 h-10 w-full"
          />
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-800/50 text-gray-400 text-sm border-b border-white/10">
                <th className="p-4 font-medium">ID</th>
                <th className="p-4 font-medium">Citizen</th>
                <th className="p-4 font-medium">Type</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr><td colSpan={6} className="p-8 text-center text-gray-400">Loading...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={6} className="p-8 text-center text-gray-400">No complaints found.</td></tr>
              ) : (
                filtered.map((complaint: any) => (
                  <tr key={complaint.ComplaintID} className="hover:bg-gray-800/30 transition-colors">
                    <td className="p-4 text-gray-300">#{complaint.ComplaintID}</td>
                    <td className="p-4">
                      <p className="text-white font-medium">{complaint.CitizenName || 'Unknown'}</p>
                      <p className="text-xs text-gray-500">{complaint.CitizenEmail}</p>
                    </td>
                    <td className="p-4 text-white">{complaint.ComplaintType}</td>
                    <td className="p-4 text-gray-400 text-sm">{new Date(complaint.DateFiled).toLocaleDateString()}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                        complaint.Status === 'Closed' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                        complaint.Status === 'Pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' : 
                        'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      }`}>
                        {complaint.Status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      {complaint.Status === 'Pending' && (
                        <button 
                          onClick={() => { setSelectedComplaint(complaint); setIsAssignModalOpen(true); }}
                          className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs rounded transition-colors"
                        >
                          Assign
                        </button>
                      )}
                      {complaint.Status === 'Assigned' && (
                        <button 
                          onClick={() => { setSelectedComplaint(complaint); setIsStatusModalOpen(true); }}
                          className="px-3 py-1 bg-cyan-600 hover:bg-cyan-500 text-white text-xs rounded transition-colors"
                        >
                          Update
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign Modal */}
      <AnimatePresence>
        {isAssignModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card w-full max-w-md p-6 border border-white/20 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <UserPlus className="text-blue-400" /> Assign Officer
                </h3>
                <button onClick={() => setIsAssignModalOpen(false)} className="text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="mb-4 bg-gray-900/50 p-3 rounded border border-white/5">
                <p className="text-sm text-gray-400">Complaint ID: <span className="text-white">#{selectedComplaint?.ComplaintID}</span></p>
                <p className="text-sm text-gray-400">Type: <span className="text-white">{selectedComplaint?.ComplaintType}</span></p>
              </div>

              <form onSubmit={handleAssign}>
                <div className="space-y-4 mb-6">
                  <label className="block text-sm font-medium text-gray-300">Select Officer</label>
                  <select 
                    required
                    value={selectedOfficer}
                    onChange={(e) => setSelectedOfficer(e.target.value)}
                    className="input-field bg-gray-900"
                  >
                    <option value="">-- Choose Officer --</option>
                    {officers.map((off: any) => (
                      <option key={off.OfficerID} value={off.OfficerID}>
                        {off.Name} ({off.OfficerRank})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex justify-end gap-3">
                  <button type="button" onClick={() => setIsAssignModalOpen(false)} className="px-4 py-2 text-gray-400 hover:text-white">Cancel</button>
                  <button type="submit" className="btn-primary py-2">Confirm Assignment</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageComplaints;
