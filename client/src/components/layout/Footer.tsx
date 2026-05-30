import { Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="glass-card mt-auto rounded-none border-b-0 border-x-0 border-t border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-gray-300">
          <Shield className="h-6 w-6 text-blue-500" />
          <span className="font-semibold text-lg bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            CyberPortal
          </span>
        </div>
        
        <div className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Cyber Crime Complaint Management System. All rights reserved.
        </div>
        
        <div className="flex gap-4 text-sm text-gray-400">
          <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Contact Support</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
