import React, { useState } from 'react';
import { useGame } from '../context/MockGameContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Package, Star } from 'lucide-react';

interface InventoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InventoryModal: React.FC<InventoryModalProps> = ({ isOpen, onClose }) => {
  const { state } = useGame();
  const [selectedRarity, setSelectedRarity] = useState<string>('all');

  // Helper functions
  const getRarityName = (rarity: number) => {
    const names = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
    return names[rarity] || 'Unknown';
  };

  const getRarityColor = (rarity: number) => {
    const colors = ['text-gray-400', 'text-green-400', 'text-blue-400', 'text-purple-400', 'text-yellow-400'];
    return colors[rarity] || 'text-gray-400';
  };

  const getRarityBgColor = (rarity: number) => {
    const colors = ['bg-gray-500/20', 'bg-green-500/20', 'bg-blue-500/20', 'bg-purple-500/20', 'bg-yellow-500/20'];
    return colors[rarity] || 'bg-gray-500/20';
  };

  const getRarityBorderColor = (rarity: number) => {
    const colors = ['border-gray-500', 'border-green-500', 'border-blue-500', 'border-purple-500', 'border-yellow-500'];
    return colors[rarity] || 'border-gray-500';
  };

  const getSeedTypeName = (seedType: number) => {
    const names = ['Blue Dream', 'OG Kush', 'White Widow', 'Purple Haze', 'Sour Diesel'];
    return names[seedType] || 'Unknown Strain';
  };

  const getSeedTypeEmoji = (seedType: number) => {
    const emojis = ['🌿', '🍃', '🌱', '🌾', '🌳'];
    return emojis[seedType] || '🌿';
  };

  const calculateGrowPower = (seedType: number, rarity: number): number => {
    const basePower = [10, 25, 50, 100, 250][seedType] || 10;
    const rarityMultiplier = [1, 2, 4, 8, 16][rarity] || 1;
    return basePower * rarityMultiplier;
  };

  // Group seed packs by rarity
  const groupedPacks = state.seedPacks.reduce((acc, pack) => {
    const rarity = getRarityName(pack.rarity);
    if (!acc[rarity]) {
      acc[rarity] = [];
    }
    acc[rarity].push(pack);
    return acc;
  }, {} as Record<string, typeof state.seedPacks>);

  // Filter by selected rarity
  const filteredPacks = selectedRarity === 'all' 
    ? state.seedPacks 
    : groupedPacks[selectedRarity] || [];

  const rarityOptions = [
    { value: 'all', label: 'All Strains', count: state.seedPacks.length },
    { value: 'Common', label: 'Common', count: groupedPacks['Common']?.length || 0 },
    { value: 'Uncommon', label: 'Uncommon', count: groupedPacks['Uncommon']?.length || 0 },
    { value: 'Rare', label: 'Rare', count: groupedPacks['Rare']?.length || 0 },
    { value: 'Epic', label: 'Epic', count: groupedPacks['Epic']?.length || 0 },
    { value: 'Legendary', label: 'Legendary', count: groupedPacks['Legendary']?.length || 0 },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            className="bg-gray-900/95 backdrop-blur-sm rounded-2xl border border-pink-500/20 w-full max-w-6xl max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
              <div className="flex items-center space-x-3">
                <Package className="w-6 h-6 text-pink-400" />
                <h2 className="text-2xl font-bold text-white">Strain Collection</h2>
                <div className="bg-pink-500/20 text-pink-300 px-3 py-1 rounded-full text-sm font-semibold">
                  {state.seedPacks.length} Total
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition-colors duration-200"
              >
                <X className="w-4 h-4 text-white" />
              </motion.button>
            </div>

            {/* Rarity Filter */}
            <div className="p-6 border-b border-gray-700/50">
              <div className="flex flex-wrap gap-2">
                {rarityOptions.map((option) => (
                  <motion.button
                    key={option.value}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedRarity(option.value)}
                    className={`
                      px-4 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center space-x-2
                      ${selectedRarity === option.value
                        ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/25'
                        : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
                      }
                    `}
                  >
                    <span>{option.label}</span>
                    <div className="bg-white/20 text-xs px-2 py-1 rounded-full">
                      {option.count}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Inventory Grid */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {filteredPacks.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-400 mb-2">
                    {selectedRarity === 'all' ? 'No strains collected yet' : `No ${selectedRarity} strains`}
                  </h3>
                  <p className="text-gray-500">
                    {selectedRarity === 'all' 
                      ? 'Buy some packs to start your collection!' 
                      : `Try buying more packs to get ${selectedRarity} strains!`
                    }
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredPacks.map((pack, index) => (
                    <motion.div
                      key={`${pack.seedType}-${pack.rarity}-${index}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className={`
                        relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-4 border-2 transition-all duration-300 hover:scale-105
                        ${getRarityBorderColor(pack.rarity)} ${getRarityBgColor(pack.rarity)}
                      `}
                    >
                      {/* Rarity Badge */}
                      <div className="absolute -top-2 -right-2">
                        <div className={`
                          px-2 py-1 rounded-full text-xs font-bold
                          ${getRarityColor(pack.rarity)} bg-gray-900/80 border
                          ${getRarityBorderColor(pack.rarity)}
                        `}>
                          {getRarityName(pack.rarity)}
                        </div>
                      </div>

                      {/* Plant Emoji */}
                      <div className="text-center mb-4">
                        <motion.div
                          animate={{ 
                            rotate: [0, 5, -5, 0],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ 
                            duration: 3,
                            repeat: Infinity,
                            delay: index * 0.2
                          }}
                          className="text-4xl mb-2"
                        >
                          {getSeedTypeEmoji(pack.seedType)}
                        </motion.div>
                      </div>

                      {/* Strain Info */}
                      <div className="text-center">
                        <h3 className="text-white font-bold text-lg mb-1">
                          {getSeedTypeName(pack.seedType)}
                        </h3>
                        <p className="text-gray-400 text-sm mb-3">
                          #{String(pack.seedType + 1).padStart(3, '0')}
                        </p>

                        {/* Grow Power */}
                        <div className="flex items-center justify-center space-x-1 mb-3">
                          <Zap className="w-4 h-4 text-yellow-400" />
                          <span className="text-yellow-400 font-semibold">
                            {calculateGrowPower(pack.seedType, pack.rarity).toLocaleString()}
                          </span>
                          <span className="text-gray-400 text-sm">Grow Power</span>
                        </div>

                        {/* Rarity Stars */}
                        <div className="flex justify-center space-x-1">
                          {Array.from({ length: 5 }).map((_, starIndex) => (
                            <Star
                              key={starIndex}
                              className={`w-3 h-3 ${
                                starIndex < pack.rarity + 1 
                                  ? 'text-yellow-400 fill-current' 
                                  : 'text-gray-600'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Glow Effect */}
                      <div className={`
                        absolute inset-0 rounded-xl opacity-20 pointer-events-none
                        ${pack.rarity === 4 ? 'bg-gradient-to-br from-yellow-400/20 to-yellow-600/20' : ''}
                        ${pack.rarity === 3 ? 'bg-gradient-to-br from-purple-400/20 to-purple-600/20' : ''}
                        ${pack.rarity === 2 ? 'bg-gradient-to-br from-blue-400/20 to-blue-600/20' : ''}
                        ${pack.rarity === 1 ? 'bg-gradient-to-br from-green-400/20 to-green-600/20' : ''}
                        ${pack.rarity === 0 ? 'bg-gradient-to-br from-gray-400/20 to-gray-600/20' : ''}
                      `}></div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Stats */}
            <div className="p-6 border-t border-gray-700/50 bg-gray-800/50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-pink-400">
                    {state.seedPacks.length}
                  </div>
                  <div className="text-gray-400 text-sm">Total Strains</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-400">
                    {state.seedPacks.reduce((total, pack) => 
                      total + calculateGrowPower(pack.seedType, pack.rarity), 0
                    ).toLocaleString()}
                  </div>
                  <div className="text-gray-400 text-sm">Total Grow Power</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-400">
                    {Object.keys(groupedPacks).length}
                  </div>
                  <div className="text-gray-400 text-sm">Rarities Collected</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InventoryModal;
