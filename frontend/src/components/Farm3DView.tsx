import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings } from 'lucide-react';
import InventoryModal from './InventoryModal';

const Farm3DView: React.FC = () => {
  const [isInventoryOpen, setIsInventoryOpen] = useState(false);
  return (
    <div className="flex-1 relative bg-gradient-to-br from-gray-900 to-black rounded-2xl overflow-hidden border border-gray-700/50">
      {/* 3D Farm Environment */}
      <div className="relative w-full h-full min-h-[600px] bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        {/* Pink/Purple Lighting Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-pink-500/10 via-purple-600/5 to-transparent"></div>
        
        {/* Grow Light */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-64 h-2 bg-white/90 rounded-full shadow-2xl shadow-pink-500/50">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-white to-purple-600/20 rounded-full"></div>
        </div>
        
        {/* Plants */}
        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 flex space-x-8">
          {[0, 1, 2, 3].map((index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="relative"
            >
              {/* Plant Pot */}
              <div className="w-16 h-12 bg-gray-700 rounded-lg shadow-lg"></div>
              {/* Plant */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                <motion.div
                  animate={{ 
                    rotate: [0, 2, -2, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                  className="text-4xl filter drop-shadow-lg"
                  style={{ filter: 'hue-rotate(280deg) brightness(1.2)' }}
                >
                  🌿
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Character */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-20 left-16"
        >
          <div className="relative">
            {/* Character Body */}
            <div className="w-8 h-12 bg-pink-500 rounded-t-lg"></div>
            <div className="w-10 h-8 bg-gray-800 rounded-lg -mt-2"></div>
            {/* Watering Can */}
            <div className="absolute -right-2 top-2 w-4 h-6 bg-gray-600 rounded-lg transform rotate-12"></div>
          </div>
        </motion.div>
        
        {/* Shelving Units */}
        <div className="absolute bottom-0 right-8 flex space-x-4">
          {[0, 1].map((index) => (
            <motion.div
              key={index}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5 + index * 0.2, duration: 0.8 }}
              className="w-12 h-32 bg-gray-700 rounded-lg shadow-lg"
            >
              {/* Shelves */}
              <div className="space-y-2 p-2">
                {[0, 1, 2, 3].map((shelf) => (
                  <div key={shelf} className="h-4 bg-gray-600 rounded flex items-center justify-center">
                    <div className="w-2 h-2 bg-pink-500/50 rounded-full"></div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Wall Decorations */}
        <div className="absolute top-20 right-20 flex space-x-4">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2 + index * 0.1, duration: 0.5 }}
              className="w-6 h-6 bg-pink-500/30 rounded-full shadow-lg shadow-pink-500/50"
            ></motion.div>
          ))}
        </div>
        
        {/* Window */}
        <div className="absolute top-16 left-8 w-16 h-20 bg-gray-800/50 rounded-lg border border-gray-600">
          <div className="grid grid-cols-4 gap-1 p-2">
            {Array.from({ length: 16 }).map((_, index) => (
              <div key={index} className="w-2 h-2 bg-gray-600 rounded-sm"></div>
            ))}
          </div>
        </div>
        
        {/* Sofa/Bench */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-0 left-8 w-20 h-8 bg-gray-700 rounded-lg shadow-lg"
        ></motion.div>
      </div>
      
      {/* Customize Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsInventoryOpen(true)}
        className="absolute bottom-6 right-6 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-200 flex items-center space-x-2 shadow-lg"
      >
        <Settings className="w-4 h-4" />
        <span>Customize</span>
      </motion.button>

      {/* Inventory Modal */}
      <InventoryModal 
        isOpen={isInventoryOpen} 
        onClose={() => setIsInventoryOpen(false)} 
      />
    </div>
  );
};

export default Farm3DView;
