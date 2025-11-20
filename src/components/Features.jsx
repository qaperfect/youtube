import React from 'react';
import {motion} from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
const {FiZap,FiShield,FiDownload,FiHeart,FiMonitor,FiClock}=FiIcons;
const Features=()=> {
const features=[
 {icon: FiZap,title: 'Lightning Fast',description: 'Download videos and thumbnails in seconds with our optimized servers'},{icon: FiShield,title: 'Safe & Secure',description: 'No malware,no ads,no tracking. Your privacy is our priority'},{icon: FiDownload,title: 'Multiple Formats',description: 'Support for various video qualities and thumbnail resolutions'},{icon: FiHeart,title: 'Completely Free',description: 'No hidden fees,no subscriptions. Always free to use'},{icon: FiMonitor,title: 'All Devices',description: 'Works perfectly on desktop,tablet,and mobile devices'},{icon: FiClock,title: '24/7 Available',description: 'Download anytime,anywhere. No server downtime'}
];
const containerVariants={hidden: {opacity: 0},visible: {opacity: 1,transition: {staggerChildren: 0.1}}};
const itemVariants={hidden: {opacity: 0,y: 30},visible: {opacity: 1,y: 0,transition: {duration: 0.6}}};
return (
 <section className="py-16 px-4">
  <div className="max-w-7xl mx-auto">
   <motion.div initial={{opacity: 0,y: 30}} whileInView={{opacity: 1,y: 0}} transition={{duration: 0.8}} viewport={{once: true}} className="text-center mb-16" >
    <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose iDownload?</h2>
    <p className="text-xl text-gray-300 max-w-2xl mx-auto">The most reliable and feature-rich YouTube downloader,crafted by DevPerfection</p>
   </motion.div>
   <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{once: true}} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" >
    {features.map((feature,index)=> (
     <motion.div key={index} variants={itemVariants} className="bg-black/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300 group" >
      <div className="flex items-center space-x-4 mb-4">
       <div className="bg-blue-600 p-3 rounded-xl group-hover:bg-blue-500 transition-colors">
        <SafeIcon icon={feature.icon} className="text-white text-xl" />
       </div>
       <h3 className="text-xl font-bold">{feature.title}</h3>
      </div>
      <p className="text-gray-300 leading-relaxed">{feature.description}</p>
     </motion.div>
    ))}
   </motion.div>
   <motion.div initial={{opacity: 0,y: 30}} whileInView={{opacity: 1,y: 0}} transition={{duration: 0.8,delay: 0.4}} viewport={{once: true}} className="text-center mt-16" >
    <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-8 border border-blue-500/20">
     <h3 className="text-2xl font-bold mb-4">Ready to Download?</h3>
     <p className="text-gray-300 mb-6">Join millions of users who trust iDownload for their YouTube downloading needs</p>
     <motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium transition-colors inline-flex items-center space-x-2" onClick={()=> window.scrollTo({top: 0,behavior: 'smooth'})} >
      <SafeIcon icon={FiDownload} />
      <span>Start Downloading Now</span>
     </motion.button>
    </div>
   </motion.div>
  </div>
 </section>
);
};
export default Features;