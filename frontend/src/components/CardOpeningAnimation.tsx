import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CardOpeningAnimationProps {
  isOpen: boolean;
  onClose: () => void;
  quantity: number;
  onComplete: (results: any[]) => void;
}

const CardOpeningAnimation: React.FC<CardOpeningAnimationProps> = ({ 
  isOpen, 
  onClose, 
  quantity,
  onComplete 
}) => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [results, setResults] = useState<any[]>([]);

  // Helper functions
  const getRarityName = (rarity: number) => {
    const names = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
    return names[rarity] || 'Unknown';
  };


  const getSeedTypeName = (seedType: number) => {
    const names = ['OG Kush', 'Blue Dream', 'Sour Diesel', 'Gorilla Glue'];
    return names[seedType] || 'Unknown Strain';
  };

  const calculateGrowPower = (seedType: number, rarity: number): number => {
    const basePower = [100, 180, 300, 1000][seedType] || 100;
    const rarityMultiplier = [1, 1.5, 2, 3, 5][rarity] || 1;
    return Math.floor(basePower * rarityMultiplier);
  };

  // Animation logic
  useEffect(() => {
    if (!isOpen) return;

    // Card assets
    const cardAssets = [
      '/assets/card_01.webp',
      '/assets/card_02.webp', 
      '/assets/card_03.webp',
      '/assets/card_05.webp'
    ];

    // Generate random results based on quantity
    const generateResults = (qty: number) => {
      const results = [];
      for (let i = 0; i < qty; i++) {
        results.push({
          id: `card_${i}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          seedType: Math.floor(Math.random() * 4),
          rarity: Math.floor(Math.random() * 5),
          cardImage: cardAssets[Math.floor(Math.random() * cardAssets.length)]
        });
      }
      return results;
    };

    // Generate new results when modal opens
    const newResults = generateResults(quantity);
    setResults(newResults);

    const startAnimation = () => {
      setCurrentCardIndex(0);
      setIsComplete(false);
      setIsLoading(true);

      // 3 second loading state
      setTimeout(() => {
        setIsLoading(false);
        
        const revealNextCard = (index: number) => {
          if (index < newResults.length) {
            setCurrentCardIndex(index);
            
            setTimeout(() => {
              revealNextCard(index + 1);
            }, 1000);
          } else {
            setIsComplete(true);
            setTimeout(() => {
              onComplete(newResults);
              onClose();
            }, 2000);
          }
        };

        // Start revealing cards after loading
        setTimeout(() => {
          revealNextCard(0);
        }, 500);
      }, 3000); // 3 second loading
    };

    startAnimation();
  }, [isOpen, quantity, onComplete, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-gradient-to-br from-gray-900/80 via-purple-900/80 to-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50"
      >
        {/* Loading State */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-center"
          >
            <div className="mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-6"
              />
              <h2 className="text-3xl font-bold text-white mb-4">Opening Packs...</h2>
              <p className="text-gray-300 text-lg">Shuffling the cards...</p>
            </div>
            
            {/* Pack Image with Animation */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotateY: [0, 180, 360]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex justify-center"
            >
              <img
                src="/assets/Pack image.webp"
                alt="Opening Pack"
                className="w-32 h-40 object-cover rounded-xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}

        {/* Cards Display */}
        {!isLoading && (
          <div className="flex items-center justify-center space-x-8">
            {results.map((result, index) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
                animate={{ 
                  opacity: index <= currentCardIndex ? 1 : 0,
                  scale: index <= currentCardIndex ? 1 : 0.5,
                  rotateY: index <= currentCardIndex ? 0 : 180
                }}
                transition={{ duration: 0.8, delay: index * 0.3 }}
                className={`relative ${index <= currentCardIndex ? 'block' : 'hidden'}`}
              >
                {/* Card Container */}
                <div className="relative w-64 h-80 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={result.cardImage}
                    alt={getSeedTypeName(result.seedType)}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Card Glow Effect */}
                  <motion.div
                    animate={{ 
                      opacity: index === currentCardIndex ? [0.3, 0.8, 0.3] : 0.2,
                      scale: index === currentCardIndex ? [1, 1.05, 1] : 1
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"
                  />
                  
                  {/* Sparkle Effects */}
                  {index === currentCardIndex && (
                    <div className="absolute inset-0 pointer-events-none">
                      {[...Array(8)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                          style={{
                            left: `${20 + (i * 10)}%`,
                            top: `${15 + (i * 8)}%`,
                          }}
                          animate={{
                            opacity: [0, 1, 0],
                            scale: [0, 1, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                        />
                      ))}
                    </div>
                  )}
                  
                  {/* Card Info Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                    {/* Top Info */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      <div className="text-white font-bold text-lg">
                        {getSeedTypeName(result.seedType)}
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-white font-bold text-sm">
                          #{String(result.seedType + 1).padStart(3, '0')}
                        </span>
                        <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* Bottom Info */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-white/80 text-sm font-semibold mb-1">
                        GROW POWER:
                      </div>
                      <div className="text-white font-bold text-2xl mb-2">
                        {calculateGrowPower(result.seedType, result.rarity).toLocaleString()}
                      </div>
                      <div className="text-white/60 text-xs">
                        Addicted © 2023
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Rarity Label Below Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: index <= currentCardIndex ? 1 : 0, y: index <= currentCardIndex ? 0 : 20 }}
                  transition={{ delay: index * 0.3 + 0.5 }}
                  className={`text-center mt-4 font-bold text-lg ${
                    result.rarity === 0 ? 'text-gray-400' :
                    result.rarity === 1 ? 'text-green-400' :
                    result.rarity === 2 ? 'text-blue-400' :
                    result.rarity === 3 ? 'text-purple-400' :
                    'text-yellow-400'
                  }`}
                >
                  {getRarityName(result.rarity).toUpperCase()}
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}
        
        {/* Close button (only visible when complete) */}
        {isComplete && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            onClick={onClose}
            className="absolute top-8 right-8 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
          >
            <span className="text-white text-xl font-bold">×</span>
          </motion.button>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default CardOpeningAnimation;
