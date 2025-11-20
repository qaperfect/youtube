import React from 'react';
import {motion} from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
const {FiCode,FiHeart,FiUsers,FiTrendingUp,FiAward,FiGithub,FiDownload,FiShield,FiMail,}=FiIcons;
const About=()=> {
const stats=[
 {icon: FiUsers,label: 'Active Users',value: '2M+'},{icon: FiDownload,label: 'Downloads',value: '50M+'},{icon: FiTrendingUp,label: 'Success Rate',value: '99.9%'},{icon: FiAward,label: 'Years Active',value: '5+'},
];
const teamFeatures=[
 {icon: FiCode,title: 'Expert Development',description: 'Built by experienced developers with passion for clean,efficient code',},{icon: FiHeart,title: 'User-Centered Design',description: 'Every feature is designed with user experience and simplicity in mind',},{icon: FiShield,title: 'Privacy First',description: 'We respect your privacy and never store or track your downloads',},
];
return (
 <div className="min-h-screen pt-8 pb-16">
  <section className="text-center mb-16 px-4">
   <motion.div initial={{opacity: 0,y: 30}} animate={{opacity: 1,y: 0}} transition={{duration: 0.8}} className="max-w-4xl mx-auto" >
    <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">About iDownload</h1>
    <p className="text-xl md:text-2xl text-gray-300 mb-8">Crafted with precision by DevPerfection</p>
   </motion.div>
  </section>
  <section className="mb-16 px-4">
   <div className="max-w-6xl mx-auto">
    <motion.div initial={{opacity: 0,y: 30}} whileInView={{opacity: 1,y: 0}} transition={{duration: 0.8}} viewport={{once: true}} className="grid grid-cols-2 lg:grid-cols-4 gap-6" >
     {stats.map((stat,index)=> (
      <div key={index} className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10 text-center" >
       <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
        <SafeIcon icon={stat.icon} className="text-white text-xl" />
       </div>
       <div className="text-2xl font-bold text-white mb-2">{stat.value}</div>
       <div className="text-gray-300 text-sm">{stat.label}</div>
      </div>
     ))}
    </motion.div>
   </div>
  </section>
  <section className="mb-16 px-4">
   <div className="max-w-4xl mx-auto">
    <motion.div initial={{opacity: 0,y: 30}} whileInView={{opacity: 1,y: 0}} transition={{duration: 0.8}} viewport={{once: true}} className="bg-black/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10" >
     <h2 className="text-3xl font-bold mb-6 text-center">Our Story</h2>
     <div className="prose prose-lg prose-invert max-w-none">
      <p className="text-gray-300 mb-6">iDownload was born from a simple need: to provide a fast,reliable,and user-friendly way to download YouTube content. Created by DevPerfection,a team passionate about building tools that make digital life easier.</p>
      <p className="text-gray-300 mb-6">We believe that accessing your favorite YouTube videos and thumbnails should be straightforward,without the hassle of complex software or suspicious websites. That's why we built iDownload with a focus on simplicity,speed,and security.</p>
      <p className="text-gray-300">Our commitment goes beyond just providing a service. We're dedicated to maintaining the highest standards of privacy and security,ensuring that your downloads are safe and your data remains private.</p>
     </div>
    </motion.div>
   </div>
  </section>
  <section className="mb-16 px-4">
   <div className="max-w-6xl mx-auto">
    <motion.h2 initial={{opacity: 0,y: 30}} whileInView={{opacity: 1,y: 0}} transition={{duration: 0.8}} viewport={{once: true}} className="text-3xl font-bold text-center mb-12" >What Makes Us Different</motion.h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
     {teamFeatures.map((feature,index)=> (
      <motion.div key={index} initial={{opacity: 0,y: 30}} whileInView={{opacity: 1,y: 0}} transition={{duration: 0.8,delay: index * 0.2}} viewport={{once: true}} className="bg-black/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10 text-center" >
       <div className="bg-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6">
        <SafeIcon icon={feature.icon} className="text-white text-2xl" />
       </div>
       <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
       <p className="text-gray-300">{feature.description}</p>
      </motion.div>
     ))}
    </div>
   </div>
  </section>
  <section className="px-4">
   <div className="max-w-4xl mx-auto">
    <motion.div initial={{opacity: 0,y: 30}} whileInView={{opacity: 1,y: 0}} transition={{duration: 0.8}} viewport={{once: true}} className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-8 border border-blue-500/20 text-center" >
     <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
     <p className="text-gray-300 mb-6">Have questions,suggestions,or just want to say hello? We'd love to hear from you!</p>
     <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <motion.a href="mailto:contact@devperfection.com" whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium transition-colors inline-flex items-center space-x-2" >
       <SafeIcon icon={FiMail} />
       <span>Email Us</span>
      </motion.a>
      <motion.a href="https://github.com/devperfection" target="_blank" rel="noopener noreferrer" whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-xl font-medium transition-colors inline-flex items-center space-x-2" >
       <SafeIcon icon={FiGithub} />
       <span>GitHub</span>
      </motion.a>
     </div>
    </motion.div>
   </div>
  </section>
 </div>
);
};
export default About;