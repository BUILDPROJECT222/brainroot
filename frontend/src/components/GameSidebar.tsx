import React, { useState } from 'react';
import { useGame } from '../context/MockGameContext';
import { motion } from 'framer-motion';
import { HelpCircle, Lock } from 'lucide-react';

interface GameSidebarProps {
  onBuyPack: () => void;
  onUpgradeFarm: () => void;
  onClaimRewards: () => void;
}

const GameSidebar: React.FC<GameSidebarProps> = ({ onBuyPack, onUpgradeFarm, onClaimRewards }) => {
  const { state } = useGame();
  const [isOpeningPack, setIsOpeningPack] = useState(false);

  const handleBuyPack = () => {
    setIsOpeningPack(true);
    onBuyPack();
    setTimeout(() => setIsOpeningPack(false), 3000);
  };

  return (
    <div className="w-80 space-y-6">
      {/* Current Estimate Panel */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-bold text-sm uppercase tracking-wide">Current Estimate</h3>
          <HelpCircle className="w-4 h-4 text-white/60" />
        </div>
        
        <div className="text-3xl font-bold text-white mb-4">24.11</div>
        
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-white/80 text-sm">Network Share</span>
            <span className="text-white font-semibold">0.0023%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/80 text-sm">Farming $WEED per day</span>
            <span className="text-white font-semibold">398.46</span>
          </div>
        </div>
        
        <p className="text-white/60 text-xs mb-4">
          ESTIMATE (CHANGES WITH OTHER PLAYERS' GROW POWER)
        </p>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onClaimRewards}
          className="w-full bg-white text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
        >
          Claim $WEED
        </motion.button>
      </motion.div>

      {/* User Farm Info Panel */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-white font-mono text-sm">7XkQ...tRkC</span>
            <HelpCircle className="w-3 h-3 text-white/60" />
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-white/80 text-sm">Farm Level</span>
            <span className="text-white font-semibold">Level {state.farm?.level || 1}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/80 text-sm">Total Grow Power</span>
            <span className="text-white font-semibold">{state.farm?.growPower?.toLocaleString() || '0'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/80 text-sm">Total Claimed $WEED</span>
            <span className="text-white font-semibold">389.40</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/80 text-sm">Next halving?</span>
            <div className="flex items-center space-x-1">
              <span className="text-white font-semibold">3D 9H 41M 26S</span>
              <HelpCircle className="w-3 h-3 text-white/60" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Booster Pack Panel */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-bold text-sm uppercase tracking-wide">Booster Pack</h3>
          <HelpCircle className="w-4 h-4 text-white/60" />
        </div>
        
        {/* Pack Carousel */}
        <div className="relative mb-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-16 h-20 bg-gray-800/50 rounded-lg opacity-50"></div>
            <div className="w-20 h-24 bg-gradient-to-br from-blue-500/20 to-purple-600/20 border-2 border-pink-500/50 rounded-lg flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10"></div>
              <div className="text-white font-bold text-xs text-center z-10">
                <div className="text-pink-400 font-bold">ADDICTED</div>
                <div className="text-white/80">PACK</div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
            </div>
            <div className="w-16 h-20 bg-gray-800/50 rounded-lg opacity-50"></div>
          </div>
        </div>
        
        <div className="text-center mb-4">
          <span className="text-white font-semibold">300 $WEED</span>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleBuyPack}
          disabled={isOpeningPack || state.weedBalance < 300}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isOpeningPack ? (
            <div className="flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
              />
              Opening...
            </div>
          ) : (
            'Buy'
          )}
        </motion.button>
      </motion.div>

      {/* Farm Upgrade Panel */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-bold text-sm uppercase tracking-wide">Farm Upgrade</h3>
          <HelpCircle className="w-4 h-4 text-white/60" />
        </div>
        
        <div className="flex items-center justify-center h-24">
          <div className="relative">
            <Lock className="w-12 h-12 text-pink-500/50" />
            <HelpCircle className="w-6 h-6 text-white/60 absolute -top-1 -right-1" />
          </div>
        </div>
        
        <p className="text-white/60 text-xs text-center">
          Upgrade locked - Complete more tasks to unlock
        </p>
      </motion.div>
    </div>
  );
};

export default GameSidebar;
