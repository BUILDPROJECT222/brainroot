import React from 'react';
import { motion } from 'framer-motion';
import { Skull, User, Gift } from 'lucide-react';

const ModernHeader: React.FC = () => {
  return (
    <header className="bg-black/90 backdrop-blur-sm border-b border-pink-500/20 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Skull className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              ADDICTED
            </h1>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <button className="text-white/80 hover:text-pink-400 transition-colors duration-200">
              How to play
            </button>
            <button className="text-white/80 hover:text-pink-400 transition-colors duration-200">
              Trade
            </button>
            <button className="text-white/80 hover:text-pink-400 transition-colors duration-200">
              Leaderboard
            </button>
            <button className="text-white/80 hover:text-pink-400 transition-colors duration-200">
              Market
            </button>
            <button className="text-white/80 hover:text-pink-400 transition-colors duration-200">
              Stats
            </button>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-200"
            >
              <Gift className="w-4 h-4 inline mr-2" />
              Invite & Earn
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-200"
            >
              <User className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default ModernHeader;
