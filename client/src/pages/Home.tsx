import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldAlert, Search, Lock, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 cyber-grid -z-10" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-blue-900/50 border border-blue-500/30 text-blue-300 text-sm font-semibold mb-6 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
              Official Government Portal
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
          >
            <span className="block text-white">Report & Track</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">
              Cyber Crimes
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-2xl mx-auto text-xl text-gray-300 mb-12"
          >
            A secure, efficient, and transparent system for citizens to report cyber offenses and track the status of their cases in real-time.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <Link to="/file-complaint" className="btn-primary flex items-center justify-center gap-2 text-lg px-8 py-4">
              <ShieldAlert className="w-5 h-5" />
              File Complaint
            </Link>
            <Link to="/track-case" className="btn-secondary flex items-center justify-center gap-2 text-lg px-8 py-4">
              <Search className="w-5 h-5" />
              Track Case
            </Link>
          </motion.div>
        </div>

        {/* Feature Cards */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Lock, title: "Secure & Confidential", desc: "Your data is encrypted and handled with strict confidentiality protocols." },
            { icon: Zap, title: "Fast Processing", desc: "Automated routing ensures your complaint reaches the right department instantly." },
            { icon: Search, title: "Real-time Tracking", desc: "Monitor the exact status and progress of your case 24/7." }
          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 group hover:border-blue-500/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-900/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                <feature.icon className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
