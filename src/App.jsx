import React from 'react';
import {HashRouter as Router,Routes,Route} from 'react-router-dom';
import {motion} from 'framer-motion';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Footer from './components/Footer';
import './App.css';
function App() {
return (
 <Router>
  <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white">
   <Header />
   <motion.main initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 0.5}} className="min-h-screen" >
    <Routes>
     <Route path="/" element={<Home />} />
     <Route path="/about" element={<About />} />
    </Routes>
   </motion.main>
   <Footer />
  </div>
 </Router>
);
}
export default App;