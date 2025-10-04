import React, { useState } from 'react';
import { useGame } from '../context/MockGameContext';
import { motion, AnimatePresence } from 'framer-motion';
import ModernHeader from './ModernHeader';
import GameSidebar from './GameSidebar';
import Farm3DView from './Farm3DView';
import { Zap } from 'lucide-react';

const ModernGameLayout: React.FC = () => {
  const { state, buySeedPackWithSpecificItem, upgradeFarm, claimRewards } = useGame();
  const [isOpeningPack, setIsOpeningPack] = useState(false);
  const [scrollingItems, setScrollingItems] = useState<{seedType: number, rarity: number}[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealedItem, setRevealedItem] = useState<{seedType: number, rarity: number} | null>(null);

  // Helper functions for pack opening
  const getRarityName = (rarity: number) => {
    const names = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
    return names[rarity] || 'Unknown';
  };

  const getRarityColor = (rarity: number) => {
    const colors = ['text-gray-400', 'text-green-400', 'text-blue-400', 'text-purple-400', 'text-yellow-400'];
    return colors[rarity] || 'text-gray-400';
  };

  const getSeedTypeName = (seedType: number) => {
    const names = ['Blue Dream', 'OG Kush', 'White Widow', 'Purple Haze', 'Sour Diesel'];
    return names[seedType] || 'Unknown Strain';
  };

  const getSeedTypeEmoji = (seedType: number) => {
    const emojis = ['🌿', '🍃', '🌱', '🌾', '🌳'];
    return emojis[seedType] || '🌿';
  };

  const generateRandomRarity = (farmLevel: number): number => {
    if (farmLevel > 10) return Math.random() < 0.1 ? 4 : Math.random() < 0.3 ? 3 : 2;
    if (farmLevel > 5) return Math.random() < 0.2 ? 3 : Math.random() < 0.5 ? 2 : 1;
    return Math.random() < 0.3 ? 2 : Math.random() < 0.7 ? 1 : 0;
  };

  const calculateGrowPower = (seedType: number, rarity: number): number => {
    const basePower = [10, 25, 50, 100, 250][seedType] || 10;
    const rarityMultiplier = [1, 2, 4, 8, 16][rarity] || 1;
    return basePower * rarityMultiplier;
  };

  // Pack opening animation
  const startPackOpening = async () => {
    if (state.weedBalance < 300) return;
    
    setIsOpeningPack(true);
    setRevealedItem(null);
    setCurrentIndex(0);
    
    // Generate the FINAL item first (this will be the actual result)
    const finalItem = {
      seedType: Math.floor(Math.random() * 5),
      rarity: generateRandomRarity(state.farm?.level || 1)
    };
    
    // Generate random items for the scrolling effect (fake items)
    const items = [];
    for (let i = 0; i < 20; i++) {
      items.push({
        seedType: Math.floor(Math.random() * 5),
        rarity: Math.floor(Math.random() * 5)
      });
    }
    
    // Add the final item at the end
    items.push(finalItem);
    
    setScrollingItems(items);
    
    // Start scrolling animation
    let index = 0;
    const scrollInterval = setInterval(() => {
      setCurrentIndex(index);
      index++;
      
      if (index >= items.length) {
        clearInterval(scrollInterval);
        setRevealedItem(finalItem);
        
        // Call the actual buy function with the SAME item
        setTimeout(async () => {
          await buySeedPackWithSpecificItem(finalItem);
        }, 500);
        
        // Hide animation after 3 seconds
        setTimeout(() => {
          setIsOpeningPack(false);
          setRevealedItem(null);
          setScrollingItems([]);
        }, 3000);
      }
    }, 150); // Speed of scrolling
  };

  const handleBuyPack = () => {
    startPackOpening();
  };

  const handleUpgradeFarm = () => {
    upgradeFarm();
  };

  const handleClaimRewards = () => {
    claimRewards();
  };

  return (
    <div className="min-h-screen bg-black">
      <ModernHeader />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex space-x-8">
          {/* Left Sidebar */}
          <GameSidebar 
            onBuyPack={handleBuyPack}
            onUpgradeFarm={handleUpgradeFarm}
            onClaimRewards={handleClaimRewards}
          />
          
          {/* Right 3D Area */}
          <Farm3DView />
        </div>
      </main>

      {/* Pack Opening Animation Modal */}
      <AnimatePresence>
        {isOpeningPack && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gray-900/95 backdrop-blur-sm rounded-2xl p-8 max-w-4xl w-full mx-4 border border-pink-500/20"
            >
              <div className="text-center">
                <h3 className="text-3xl font-bold text-white mb-6">
                  {revealedItem ? '🎉 Pack Opened! 🎉' : '🎁 Opening Mystery Pack...'}
                </h3>
                
                {/* Horizontal Scrolling Carousel */}
                <div className="relative mb-8">
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-pink-500/50 overflow-hidden">
                    <div className="flex items-center justify-center space-x-4">
                      {/* Show 5 items at a time */}
                      {scrollingItems.slice(Math.max(0, currentIndex - 2), currentIndex + 3).map((item, idx) => {
                        const actualIndex = Math.max(0, currentIndex - 2) + idx;
                        const isCenter = actualIndex === currentIndex;
                        const isRevealed = revealedItem && actualIndex === scrollingItems.length - 1;
                        
                        return (
                          <motion.div
                            key={actualIndex}
                            className={`
                              flex-shrink-0 w-24 h-32 rounded-lg p-4 border-2 transition-all duration-300
                              ${isCenter ? 'scale-110 border-pink-500 bg-gradient-to-br from-pink-500/20 to-purple-600/20' : 'scale-90 border-gray-600 bg-gray-700/50'}
                              ${isRevealed ? 'border-yellow-500 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20' : ''}
                            `}
                            animate={isCenter ? { 
                              scale: [1.1, 1.2, 1.1],
                              rotate: [0, 2, -2, 0]
                            } : {}}
                            transition={{ 
                              duration: 0.5,
                              repeat: isCenter ? Infinity : 0,
                              repeatType: "reverse"
                            }}
                          >
                            <div className="text-center">
                              <motion.div
                                className="text-3xl mb-2"
                                animate={isCenter ? { 
                                  scale: [1, 1.2, 1],
                                  rotate: [0, 10, -10, 0]
                                } : {}}
                                transition={{ 
                                  duration: 0.8,
                                  repeat: isCenter ? Infinity : 0,
                                  repeatType: "reverse"
                                }}
                              >
                                {getSeedTypeEmoji(item.seedType)}
                              </motion.div>
                              
                              <h4 className="text-xs font-bold text-white mb-1 truncate">
                                {getSeedTypeName(item.seedType)}
                              </h4>
                              
                              <div className="flex items-center justify-center">
                                <span className={`text-xs font-bold ${getRarityColor(item.rarity)}`}>
                                  {getRarityName(item.rarity)}
                                </span>
                              </div>
                              
                              {isRevealed && (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  className="mt-2"
                                >
                                  <div className="text-yellow-400 text-xs font-bold">✨ WINNER! ✨</div>
                                </motion.div>
                              )}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                    
                    {/* Selection indicator */}
                    <div className="flex justify-center mt-4 space-x-2">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <div
                          key={idx}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            idx === 2 ? 'bg-pink-500 scale-125' : 'bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Final Revealed Item */}
                {revealedItem && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                    className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-pink-500"
                  >
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 1,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                      className="text-4xl mb-3"
                    >
                      {getSeedTypeEmoji(revealedItem.seedType)}
                    </motion.div>
                    
                    <h4 className="text-xl font-bold text-white mb-2">
                      {getSeedTypeName(revealedItem.seedType)}
                    </h4>
                    
                    <div className="flex items-center justify-center mb-3">
                      <span className={`text-lg font-bold ${getRarityColor(revealedItem.rarity)}`}>
                        {getRarityName(revealedItem.rarity)}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-center text-sm text-gray-400">
                      <Zap className="w-4 h-4 mr-1" />
                      {calculateGrowPower(revealedItem.seedType, revealedItem.rarity)} Grow Power
                    </div>
                    
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="mt-4 p-3 bg-pink-500/20 rounded-lg"
                    >
                      <p className="text-pink-300 font-semibold">✨ Added to your collection! ✨</p>
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ModernGameLayout;
