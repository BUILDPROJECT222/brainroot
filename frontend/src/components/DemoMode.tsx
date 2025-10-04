import React, { useState, useEffect } from 'react';
import { useGame } from '../context/MockGameContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Wallet, Package, Coins, Zap, CheckCircle } from 'lucide-react';

const DemoMode: React.FC = () => {
  const { state, createFarm, plantSeed, buySeedPack, buySeedPackWithSpecificItem, harvestPlant, upgradeFarm, claimRewards } = useGame();
  const [demoMode, setDemoMode] = useState(false);
  const [isOpeningPack, setIsOpeningPack] = useState(false);
  const [scrollingItems, setScrollingItems] = useState<{seedType: number, rarity: number}[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealedItem, setRevealedItem] = useState<{seedType: number, rarity: number} | null>(null);

  const handleStartDemo = () => {
    setDemoMode(true);
    createFarm();
  };

  const handlePlantRandomSeed = () => {
    const seedType = Math.floor(Math.random() * 5);
    const rarity = Math.floor(Math.random() * 5);
    plantSeed(seedType, rarity);
  };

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
          // Create a custom buySeedPack that uses the same item
          await handleBuySeedPackWithSpecificItem(finalItem);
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

  // Custom buy function that uses the specific item from animation
  const handleBuySeedPackWithSpecificItem = async (specificItem: {seedType: number, rarity: number}) => {
    await buySeedPackWithSpecificItem(specificItem);
  };

  if (!demoMode) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-weed-green to-weed-dark rounded-full flex items-center justify-center">
            <span className="text-4xl">🌿</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Welcome to Addicted</h2>
          <p className="text-gray-300 text-lg mb-8">
            A Web3 weed farming simulation game on Solana. Connect your wallet or try the demo mode to experience the game!
          </p>
          
          <div className="space-y-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStartDemo}
              className="w-full bg-gradient-to-r from-weed-green to-weed-dark hover:from-weed-light hover:to-weed-green text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 flex items-center justify-center"
            >
              <Play className="w-5 h-5 mr-2" />
              Try Demo Mode
            </motion.button>
            
            <p className="text-gray-400 text-sm">
              Demo mode lets you experience the game without connecting a wallet
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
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
              className="glass rounded-2xl p-8 max-w-4xl w-full mx-4"
            >
              <div className="text-center">
                <h3 className="text-3xl font-bold text-white mb-6">
                  {revealedItem ? '🎉 Pack Opened! 🎉' : '🎁 Opening Mystery Pack...'}
                </h3>
                
                {/* Horizontal Scrolling Carousel */}
                <div className="relative mb-8">
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-yellow-500/50 overflow-hidden">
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
                              ${isCenter ? 'scale-110 border-weed-green bg-gradient-to-br from-weed-green/20 to-weed-dark/20' : 'scale-90 border-gray-600 bg-gray-700/50'}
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
                            idx === 2 ? 'bg-weed-green scale-125' : 'bg-gray-600'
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
                    className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-weed-green"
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
                      className="mt-4 p-3 bg-green-500/20 rounded-lg"
                    >
                      <p className="text-green-300 font-semibold">✨ Added to your collection! ✨</p>
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Demo Header */}
      <div className="glass rounded-xl p-6 border-2 border-yellow-500/50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-yellow-400 mb-2">🎮 Demo Mode Active</h2>
            <p className="text-gray-300">
              You're playing in demo mode. All transactions are simulated locally.
            </p>
          </div>
          <div className="flex items-center space-x-2 glass rounded-lg px-4 py-2">
            <Wallet className="w-5 h-5 text-weed-green" />
            <span className="text-white font-semibold">
              {state.weedBalance.toLocaleString()} $WEED
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePlantRandomSeed}
          disabled={state.loading || !state.farm || state.plants.length >= (state.farm?.capacity || 0)}
          className="glass rounded-lg p-4 text-center hover:border-weed-green/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="text-2xl mb-2">🌱</div>
          <h3 className="text-white font-semibold">Plant Seed</h3>
          <p className="text-gray-400 text-sm">Plant a random seed</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={startPackOpening}
          disabled={isOpeningPack || state.weedBalance < 300}
          className="glass rounded-lg p-4 text-center hover:border-yellow-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="text-2xl mb-2">📦</div>
          <h3 className="text-white font-semibold">Buy Pack</h3>
          <p className="text-gray-400 text-sm">300 $WEED</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={upgradeFarm}
          disabled={state.loading || !state.farm || state.weedBalance < (state.farm?.level || 1) * 1000}
          className="glass rounded-lg p-4 text-center hover:border-blue-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="text-2xl mb-2">⬆️</div>
          <h3 className="text-white font-semibold">Upgrade</h3>
          <p className="text-gray-400 text-sm">{(state.farm?.level || 1) * 1000} $WEED</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={claimRewards}
          disabled={state.loading || !state.farm}
          className="glass rounded-lg p-4 text-center hover:border-green-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="text-2xl mb-2">💰</div>
          <h3 className="text-white font-semibold">Claim</h3>
          <p className="text-gray-400 text-sm">Farming rewards</p>
        </motion.button>
      </div>

      {/* Farm Stats */}
      {state.farm && (
        <div className="glass rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Farm Status</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{state.farm.level}</div>
              <div className="text-gray-400 text-sm">Level</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{state.plants.length}/{state.farm.capacity}</div>
              <div className="text-gray-400 text-sm">Plants</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{state.farm.growPower}</div>
              <div className="text-gray-400 text-sm">Grow Power</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">{state.seedPacks.length}</div>
              <div className="text-gray-400 text-sm">Seed Packs</div>
            </div>
          </div>
        </div>
      )}

      {/* Plants */}
      {state.plants.length > 0 && (
        <div className="glass rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Your Plants</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {state.plants.map((plant, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-4 border-2 border-weed-green/50"
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">🌿</div>
                  <h4 className="text-white font-semibold">Plant #{index + 1}</h4>
                  <div className="text-weed-green text-sm font-semibold">
                    {plant.growPower} GP
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => harvestPlant(plant.owner)}
                    className="mt-2 w-full bg-gradient-to-r from-weed-green to-weed-dark hover:from-weed-light hover:to-weed-green text-white font-semibold py-1 px-3 rounded text-sm transition-all duration-200"
                  >
                    Harvest
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Seed Packs */}
      {state.seedPacks.length > 0 && (
        <div className="glass rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Your Seed Packs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {state.seedPacks.map((pack, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-4 border-2 ${
                  pack.opened ? 'border-weed-green' : 'border-yellow-500'
                }`}
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">{pack.opened ? '🌿' : '📦'}</div>
                  <h4 className="text-white font-semibold">
                    {pack.opened ? 'Opened' : 'Mystery Pack'}
                  </h4>
                  {pack.opened && (
                    <div className="text-weed-green text-sm">
                      Rarity: {['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'][pack.rarity]}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DemoMode;

