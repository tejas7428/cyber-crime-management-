import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { UserPlus, User, Mail, Phone, MapPin, Hash, Lock } from 'lucide-react';
import api from '../services/api';

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const response = await api.post('/register', data);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 relative py-12">
      <div className="absolute inset-0 cyber-grid -z-10 opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <div className="glass-card p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-400" />
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Create Citizen Account</h2>
            <p className="text-gray-400">Register to file and track cyber crime complaints</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1 relative">
                <label className="text-sm font-medium text-gray-300">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input 
                    type="text" 
                    {...register('Name', { required: 'Name is required' })}
                    className="input-field pl-10"
                    placeholder="John Doe"
                  />
                </div>
                {errors.Name && <span className="text-red-400 text-xs">{errors.Name.message?.toString()}</span>}
              </div>

              <div className="space-y-1 relative">
                <label className="text-sm font-medium text-gray-300">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input 
                    type="email" 
                    {...register('Email', { required: 'Email is required' })}
                    className="input-field pl-10"
                    placeholder="john@example.com"
                  />
                </div>
                {errors.Email && <span className="text-red-400 text-xs">{errors.Email.message?.toString()}</span>}
              </div>

              <div className="space-y-1 relative">
                <label className="text-sm font-medium text-gray-300">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input 
                    type="text" 
                    {...register('Phone', { required: 'Phone is required' })}
                    className="input-field pl-10"
                    placeholder="+91 9876543210"
                  />
                </div>
              </div>

              <div className="space-y-1 relative">
                <label className="text-sm font-medium text-gray-300">City</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input 
                    type="text" 
                    {...register('City', { required: 'City is required' })}
                    className="input-field pl-10"
                    placeholder="Mumbai"
                  />
                </div>
              </div>

              <div className="space-y-1 relative">
                <label className="text-sm font-medium text-gray-300">Pincode</label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input 
                    type="text" 
                    {...register('Pincode', { required: 'Pincode is required' })}
                    className="input-field pl-10"
                    placeholder="400001"
                  />
                </div>
              </div>

              <div className="space-y-1 relative">
                <label className="text-sm font-medium text-gray-300">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input 
                    type="password" 
                    {...register('Password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
                    className="input-field pl-10"
                    placeholder="Create a strong password"
                  />
                </div>
                {errors.Password && <span className="text-red-400 text-xs">{errors.Password.message?.toString()}</span>}
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full flex justify-center items-center gap-2 mt-8"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <UserPlus className="w-5 h-5" /> Register Account
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium">
              Sign in here
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
