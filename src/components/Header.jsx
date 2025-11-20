import React,{useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {motion} from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
const {FiDownload,FiMenu,FiX,FiHome,FiInfo}=FiIcons;
const Header=()=> {
const [isMenuOpen,setIsMenuOpen]=useState(false);
const location=useLocation();
const navItems=[
 {path: '/',label: 'Home',icon: FiHome},{path: '/about',label: 'About',icon: FiInfo}
];
return (
 <header className="bg-black/20 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
   <div className="flex justify-between items-center h-16">
    <Link to="/" className="flex items-center space-x-2">
     <motion.div whileHover={{rotate: 360}} transition={{duration: 0.5}} className="bg-blue-600 p-2 rounded-lg" >
      <SafeIcon icon={FiDownload} className="text-white text-xl" />
     </motion.div>
     <div>
      <h1 className="text-xl font-bold text-white">iDownload</h1>
      <p className="text-xs text-gray-300">by DevPerfection</p>
     </div>
    </Link>
    {/* Desktop Navigation */}
    <nav className="hidden md:flex space-x-8">
     {navItems.map((item)=> (
      <Link key={item.path} to={item.path} className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${location.pathname===item.path ? 'bg-blue-600 text-white' : 'text-gray-300 hover:text-white hover:bg-white/10'}`} >
       <SafeIcon icon={item.icon} className="text-sm" />
       <span>{item.label}</span>
      </Link>
     ))}
    </nav>
    {/* Mobile Menu Button */}
    <button className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors" onClick={()=> setIsMenuOpen(!isMenuOpen)} >
     <SafeIcon icon={isMenuOpen ? FiX : FiMenu} className="text-xl text-white" />
    </button>
   </div>
   {/* Mobile Navigation */}
   {isMenuOpen && (
    <motion.nav initial={{opacity: 0,y: -20}} animate={{opacity: 1,y: 0}} exit={{opacity: 0,y: -20}} className="md:hidden pb-4" >
     {navItems.map((item)=> (
      <Link key={item.path} to={item.path} className={`flex items-center space-x-2 px-3 py-3 rounded-lg transition-all duration-200 ${location.pathname===item.path ? 'bg-blue-600 text-white' : 'text-gray-300 hover:text-white hover:bg-white/10'}`} onClick={()=> setIsMenuOpen(false)} >
       <SafeIcon icon={item.icon} className="text-sm" />
       <span>{item.label}</span>
      </Link>
     ))}
    </motion.nav>
   )}
  </div>
 </header>
);
};
export default Header;