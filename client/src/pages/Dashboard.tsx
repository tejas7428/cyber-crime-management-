import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await api.get('/complaints');
        setComplaints(response.data);
      } catch (error) {
        console.error("Failed to fetch complaints", error);
      } finally {
        setLoading(false);
      }
    };
    
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      fetchComplaints();
    }
  }, [navigate]);

  const stats = [
    { title: 'Total Complaints', value: complaints.length, icon: FileText, color: 'text-blue-400' },
    { title: 'Pending', value: complaints.filter((c: any) => c.Status === 'Pending').length, icon: Clock, color: 'text-yellow-400' },
    { title: 'Assigned', value: complaints.filter((c: any) => c.Status === 'Assigned').length, icon: AlertCircle, color: 'text-orange-400' },
    { title: 'Closed', value: complaints.filter((c: any) => c.Status === 'Closed').length, icon: CheckCircle, color: 'text-green-400' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Citizen Dashboard</h1>
        <Link to="/file-complaint" className="btn-primary">
          File New Complaint
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
                <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-gray-800 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Complaints Table */}
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10">
          <h2 className="text-xl font-semibold text-white">Your Recent Complaints</h2>
        </div>
        
        {loading ? (
          <div className="p-8 text-center text-gray-400">Loading complaints...</div>
        ) : complaints.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            No complaints filed yet. 
            <br />
            <Link to="/file-complaint" className="text-blue-400 mt-2 inline-block hover:underline">File one now</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-800/50 text-gray-400 text-sm">
                  <th className="p-4 font-medium">ID</th>
                  <th className="p-4 font-medium">Type</th>
                  <th className="p-4 font-medium">Date Filed</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {complaints.map((complaint: any) => (
                  <tr key={complaint.ComplaintID} className="hover:bg-gray-800/30 transition-colors">
                    <td className="p-4 text-gray-300">#{complaint.ComplaintID}</td>
                    <td className="p-4 text-white font-medium">{complaint.ComplaintType}</td>
                    <td className="p-4 text-gray-400">{new Date(complaint.DateFiled).toLocaleDateString()}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        complaint.Status === 'Closed' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                        complaint.Status === 'Pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' : 
                        'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      }`}>
                        {complaint.Status}
                      </span>
                    </td>
                    <td className="p-4">
                      <Link to={`/track-case/${complaint.ComplaintID}`} className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
                        Track Status
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
