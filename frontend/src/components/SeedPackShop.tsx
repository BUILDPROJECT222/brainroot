import React, { useState, useEffect } from 'react';
import { useGame } from '../context/MockGameContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Coins, Star, Zap, CheckCircle } from 'lucide-react';

const SeedPackShop: React.FC = () => {
  const { state, buySeedPack, openSeedPack } = useGame();
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastPackResult, setLastPackResult] = useState<{seedType: number, rarity: number} | null>(null);
  const [isOpeningPack, setIsOpeningPack] = useState(false);
  const [openingProgress, setOpeningProgress] = useState(0);
  const [revealedItem, setRevealedItem] = useState<{seedType: number, rarity: number} | null>(null);
  const [scrollingItems, setScrollingItems] = useState<{seedType: number, rarity: number}[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Show success notification when a new pack is added
  useEffect(() => {
    if (state.seedPacks.length > 0) {
      const latestPack = state.seedPacks[state.seedPacks.length - 1];
      if (latestPack.opened) {
        setLastPackResult({ seedType: latestPack.seedType, rarity: latestPack.rarity });
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      }
    }
  }, [state.seedPacks]);

  // Pack opening animation
  const startPackOpening = async () => {
    if (state.weedBalance < 300) return;
    
    setIsOpeningPack(true);
    setOpeningProgress(0);
    setRevealedItem(null);
    setCurrentIndex(0);
    
    // Generate random items for the scrolling effect
    const items = [];
    for (let i = 0; i < 20; i++) {
      items.push({
        seedType: Math.floor(Math.random() * 5),
        rarity: Math.floor(Math.random() * 5)
      });
    }
    
    // Add the final item at the end
    const finalItem = {
      seedType: Math.floor(Math.random() * 5),
      rarity: generateRandomRarity(state.farm?.level || 1)
    };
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
        
        // Call the actual buy function
        setTimeout(async () => {
          await buySeedPack();
        }, 500);
        
        // Hide animation after 3 seconds
        setTimeout(() => {
          setIsOpeningPack(false);
          setOpeningProgress(0);
          setRevealedItem(null);
          setScrollingItems([]);
        }, 3000);
      }
    }, 150); // Speed of scrolling
  };

  const packTiers = [
    {
      name: 'Basic Pack',
      cost: 300,
      description: 'Contains 1 random seed',
      color: 'from-gray-500 to-gray-600',
      glow: 'shadow-gray-500/30',
      icon: '📦',
    },
    {
      name: 'Premium Pack',
      cost: 1000,
      description: 'Higher chance for rare seeds',
      color: 'from-blue-500 to-blue-600',
      glow: 'shadow-blue-500/30',
      icon: '💎',
    },
    {
      name: 'Legendary Pack',
      cost: 3000,
      description: 'Guaranteed rare or better',
      color: 'from-purple-500 to-purple-600',
      glow: 'shadow-purple-500/30',
      icon: '👑',
    },
  ];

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

  const handleBuyPack = (tier: number) => {
    startPackOpening();
  };

  const generateRandomRarity = (farmLevel: number): number => {
    if (farmLevel > 10) return Math.random() < 0.1 ? 4 : Math.random() < 0.3 ? 3 : 2;
    if (farmLevel > 5) return Math.random() < 0.2 ? 3 : Math.random() < 0.5 ? 2 : 1;
    return Math.random() < 0.3 ? 2 : Math.random() < 0.7 ? 1 : 0;
  };

  const handleOpenPack = (packIndex: number) => {
    const pack = state.seedPacks[packIndex];
    if (pack && !pack.opened) {
      openSeedPack(pack.owner);
    }
  };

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

      {/* Success Notification */}
      <AnimatePresence>
        {showSuccess && lastPackResult && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            className="glass border-green-500/50 bg-green-500/10 rounded-xl p-4"
          >
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <div>
                <p className="text-green-200 font-semibold">🎉 Pack Opened Successfully!</p>
                <p className="text-green-300 text-sm">
                  You got: <span className="font-bold">{getSeedTypeName(lastPackResult.seedType)}</span> - 
                  <span className={`font-bold ${getRarityColor(lastPackResult.rarity)}`}>
                    {' '}{getRarityName(lastPackResult.rarity)}
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shop Header */}
      <div className="glass rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Seed Pack Shop</h2>
            <p className="text-gray-300">
              Buy mystery seed packs to expand your farm. Each pack contains random seeds with different rarities.
            </p>
          </div>
          <div className="flex items-center space-x-2 glass rounded-lg px-4 py-2">
            <Coins className="w-5 h-5 text-weed-green" />
            <span className="text-white font-semibold">
              {state.weedBalance.toLocaleString()} $WEED
            </span>
          </div>
        </div>
      </div>

      {/* Pack Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packTiers.map((tier, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`
              glass rounded-xl p-6 border-2 border-transparent hover:border-weed-green/50 transition-all duration-200
              ${tier.glow}
            `}
          >
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">{tier.icon}</div>
              <h3 className="text-xl font-bold text-white">{tier.name}</h3>
              <p className="text-gray-300 text-sm">{tier.description}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Cost:</span>
                <span className="text-weed-green font-semibold flex items-center">
                  <Coins className="w-4 h-4 mr-1" />
                  {tier.cost} $WEED
                </span>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleBuyPack(index)}
                disabled={isOpeningPack || state.weedBalance < tier.cost}
                className={`
                  w-full bg-gradient-to-r ${tier.color} hover:opacity-90 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
                `}
              >
                {isOpeningPack ? (
                  <div className="flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                    Opening Pack...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <Package className="w-4 h-4 mr-2" />
                    Buy Pack
                  </div>
                )}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Owned Seed Packs */}
      {state.seedPacks.length > 0 && (
        <div className="glass rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">Your Seed Packs</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {state.seedPacks.map((pack, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, rotateY: -180 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  rotateY: 0,
                  transition: { 
                    delay: index * 0.1,
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100
                  }
                }}
                className={`
                  relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-4 border-2
                  ${pack.opened ? 'border-weed-green plant-glow' : 'border-yellow-500 pack-glow'}
                `}
              >
                {!pack.opened && (
                  <div className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                    NEW
                  </div>
                )}

                <div className="text-center">
                  <motion.div 
                    className="text-3xl mb-2"
                    animate={pack.opened ? { 
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    } : {}}
                    transition={{ 
                      duration: 1,
                      repeat: pack.opened ? Infinity : 0,
                      repeatType: "reverse"
                    }}
                  >
                    {pack.opened ? getSeedTypeEmoji(pack.seedType) : '📦'}
                  </motion.div>
                  
                  {pack.opened ? (
                    <motion.div 
                      className="space-y-2"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <h4 className="font-semibold text-white">
                        {getSeedTypeName(pack.seedType)}
                      </h4>
                      <div className="flex items-center justify-center">
                        <span className={`text-sm font-semibold ${getRarityColor(pack.rarity)}`}>
                          {getRarityName(pack.rarity)}
                        </span>
                      </div>
                      <div className="flex items-center justify-center text-xs text-gray-400">
                        <Zap className="w-3 h-3 mr-1" />
                        {calculateGrowPower(pack.seedType, pack.rarity)} GP
                      </div>
                      <div className="mt-2 p-2 bg-green-500/20 rounded-lg">
                        <p className="text-green-300 text-xs font-semibold">✨ Pack Opened! ✨</p>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="space-y-2">
                      <h4 className="font-semibold text-white">Mystery Pack</h4>
                      <p className="text-gray-400 text-sm">Click to open!</p>
                    </div>
                  )}
                </div>

                {!pack.opened && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleOpenPack(index)}
                    className="w-full mt-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-semibold py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center"
                  >
                    <Package className="w-4 h-4 mr-2" />
                    Open Pack
                  </motion.button>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Pack Opening Animation Placeholder */}
      {state.seedPacks.length === 0 && (
        <div className="glass rounded-xl p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-700 rounded-full flex items-center justify-center">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-400 text-lg">No seed packs yet</p>
          <p className="text-gray-500 text-sm">Buy your first pack to start collecting seeds!</p>
        </div>
      )}
    </div>
  );
};

// Helper function to calculate grow power
function calculateGrowPower(seedType: number, rarity: number): number {
  const basePower = [10, 25, 50, 100, 250][seedType] || 10;
  const rarityMultiplier = [1, 2, 4, 8, 16][rarity] || 1;
  return basePower * rarityMultiplier;
}

export default SeedPackShop;

