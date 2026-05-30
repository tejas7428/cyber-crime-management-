import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ShieldAlert, CheckCircle2, ChevronRight, FileText } from 'lucide-react';
import api from '../services/api';

const FileComplaint = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [complaintId, setComplaintId] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  if (!token) {
    navigate('/login');
    return null;
  }

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const response = await api.post('/complaint', data);
      setComplaintId(response.data.complaintId);
      setStep(3); // Success step
      toast.success('Complaint filed successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to file complaint');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = (e: React.MouseEvent) => {
    e.preventDefault();
    setStep(2);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-white mb-2">File a Cyber Complaint</h1>
        <p className="text-gray-400">Provide accurate details to help us investigate effectively</p>
      </div>

      {/* Progress Bar */}
      <div className="flex justify-between items-center mb-12 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-800 -z-10" />
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-500 -z-10 transition-all duration-500"
          style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
        />
        
        {[1, 2, 3].map((num) => (
          <div 
            key={num}
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
              step >= num ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'bg-gray-800 text-gray-500'
            }`}
          >
            {num}
          </div>
        ))}
      </div>

      <div className="glass-card p-8">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <FileText className="text-blue-400" />
                Step 1: Incident Category
              </h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Type of Cyber Crime</label>
                  <select 
                    {...register('ComplaintType', { required: true })}
                    className="input-field bg-gray-900/80 cursor-pointer"
                  >
                    <option value="">Select Category</option>
                    <option value="Financial Fraud">Financial Fraud / UPI Fraud</option>
                    <option value="Identity Theft">Identity Theft</option>
                    <option value="Cyber Bullying">Cyber Bullying / Harassment</option>
                    <option value="Hacking">Hacking / Unauthorized Access</option>
                    <option value="Phishing">Phishing Email / Links</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="flex justify-end">
                  <button onClick={nextStep} className="btn-primary flex items-center gap-2">
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <ShieldAlert className="text-blue-400" />
                Step 2: Incident Description
              </h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Detailed Description</label>
                  <textarea 
                    {...register('Description', { required: 'Please provide details', minLength: 20 })}
                    className="input-field min-h-[200px] resize-y"
                    placeholder="Provide detailed information about what happened, when it happened, and any evidence you have..."
                  ></textarea>
                  {errors.Description && <span className="text-red-400 text-xs">{errors.Description.message?.toString()}</span>}
                </div>
                
                <div className="flex justify-between items-center pt-4 border-t border-white/10">
                  <button type="button" onClick={() => setStep(1)} className="text-gray-400 hover:text-white transition-colors">
                    Back
                  </button>
                  <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    ) : (
                      'Submit Complaint'
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                <CheckCircle2 className="w-10 h-10 text-green-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Complaint Submitted</h2>
              <p className="text-gray-400 mb-6">Your complaint has been registered successfully.</p>
              
              <div className="bg-gray-900/50 rounded-lg p-6 max-w-sm mx-auto mb-8 border border-white/5">
                <p className="text-sm text-gray-400 mb-1">Your Complaint Tracking ID is:</p>
                <p className="text-3xl font-mono font-bold text-cyan-400">#{complaintId}</p>
                <p className="text-xs text-gray-500 mt-2">Please save this ID for future reference.</p>
              </div>

              <div className="flex justify-center gap-4">
                <button onClick={() => navigate('/dashboard')} className="btn-secondary">
                  Go to Dashboard
                </button>
                <button onClick={() => navigate(`/track-case/${complaintId}`)} className="btn-primary">
                  Track Status
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FileComplaint;
