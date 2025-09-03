import Lottie from 'lottie-react';
import loadingAnimation from '../assets/H7BqhGbv8g.json'; 
import { motion } from 'framer-motion';  

export default function Loading() {
  return (
    <div className="fixed inset-0 flex flex-col justify-center items-center bg-white z-50">
      <Lottie animationData={loadingAnimation} loop={true} className="w-70 h-70" />

    
      <motion.h1
        className="text-gray-500 mt-4 text-4xl font-semibold font-inter"
        initial={{ opacity: 0, y: 20 }}       
        animate={{ opacity: 1, y: 0 }}    
        transition={{
          duration: 2,                      
          ease: 'easeOut',
          repeat: Infinity,                 
          repeatType: 'reverse',              
          repeatDelay: 1                      
        }}
      >
        ዘ_Elohim
      </motion.h1>
    </div>
  );
}
