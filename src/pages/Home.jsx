import React,{useState} from 'react';
import {motion} from 'framer-motion';
import VideoDownloader from '../components/VideoDownloader';
import ThumbnailDownloader from '../components/ThumbnailDownloader';
import Features from '../components/Features';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
const {FiVideo,FiImage}=FiIcons;
const Home=()=> {
const [activeTab,setActiveTab]=useState('video');
const tabs=[
 {id: 'video',label: 'Video Downloader',icon: FiVideo},{id: 'thumbnail',label: 'Thumbnail Downloader',icon: FiImage}
];
return (
 <div className="min-h-screen pt-8">
  <section className="text-center mb-12 px-4">
   <motion.div initial={{opacity: 0,y: 30}} animate={{opacity: 1,y: 0}} transition={{duration: 0.8}} >
    <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Download YouTube Content</h1>
    <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">Fast,free,and easy way to download YouTube videos and thumbnails in high quality</p>
   </motion.div>
  </section>
  <div className="max-w-4xl mx-auto px-4 mb-8">
   <div className="flex flex-col sm:flex-row bg-black/20 backdrop-blur-lg rounded-2xl p-2 border border-white/10">
    {tabs.map((tab)=> (
     <button key={tab.id} onClick={()=> setActiveTab(tab.id)} className={`flex items-center justify-center space-x-2 px-6 py-4 rounded-xl transition-all duration-300 flex-1 ${activeTab===tab.id ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-300 hover:text-white hover:bg-white/10'}`} >
      <SafeIcon icon={tab.icon} className="text-lg" />
      <span className="font-medium">{tab.label}</span>
     </button>
    ))}
   </div>
  </div>
  <div className="max-w-4xl mx-auto px-4 mb-16">
   <motion.div key={activeTab} initial={{opacity: 0,x: 20}} animate={{opacity: 1,x: 0}} transition={{duration: 0.4}} >{activeTab==='video' ? <VideoDownloader /> : <ThumbnailDownloader />}</motion.div>
  </div>
  <Features />
 </div>
);
};
export default Home;