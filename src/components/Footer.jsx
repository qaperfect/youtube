import React from 'react';
import {Link} from 'react-router-dom';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
const {FiDownload,FiHeart,FiGithub,FiMail,FiTwitter}=FiIcons;
const Footer=()=> {
return (
 <footer className="bg-black/30 backdrop-blur-lg border-t border-white/10 mt-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
   <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
    <div className="md:col-span-2">
     <div className="flex items-center space-x-2 mb-4">
      <div className="bg-blue-600 p-2 rounded-lg">
       <SafeIcon icon={FiDownload} className="text-white text-xl" />
      </div>
      <div>
       <h3 className="text-xl font-bold text-white">iDownload</h3>
       <p className="text-xs text-gray-300">by DevPerfection</p>
      </div>
     </div>
     <p className="text-gray-300 mb-4 max-w-md">The most reliable YouTube video and thumbnail downloader. Fast,free,and secure downloads for everyone.</p>
     <div className="flex space-x-4">
      <a href="https://github.com/devperfection" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" ><SafeIcon icon={FiGithub} className="text-xl" /></a>
      <a href="https://twitter.com/devperfection" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" ><SafeIcon icon={FiTwitter} className="text-xl" /></a>
      <a href="mailto:contact@devperfection.com" className="text-gray-400 hover:text-white transition-colors" ><SafeIcon icon={FiMail} className="text-xl" /></a>
     </div>
    </div>
    <div>
     <h4 className="text-white font-semibold mb-4">Quick Links</h4>
     <ul className="space-y-2">
      <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
      <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About</Link></li>
      <li><a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a></li>
     </ul>
    </div>
    <div>
     <h4 className="text-white font-semibold mb-4">Support</h4>
     <ul className="space-y-2">
      <li><a href="#faq" className="text-gray-300 hover:text-white transition-colors">FAQ</a></li>
      <li><a href="#privacy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
      <li><a href="#terms" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a></li>
     </ul>
    </div>
   </div>
   <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
    <p className="text-gray-400 text-sm">© 2024 iDownload by DevPerfection. All rights reserved.</p>
    <p className="text-gray-400 text-sm flex items-center space-x-1 mt-4 md:mt-0">
     <span>Made with</span>
     <SafeIcon icon={FiHeart} className="text-blue-500" />
     <span>by DevPerfection</span>
    </p>
   </div>
  </div>
 </footer>
);
};
export default Footer;