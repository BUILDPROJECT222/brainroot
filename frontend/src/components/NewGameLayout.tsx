import React, { useState } from 'react';
import { useGame } from '../context/MockGameContext';
import { motion } from 'framer-motion';
import { Zap, Coins, Star, Gift } from 'lucide-react';
import FarmSetupModal from './FarmSetupModal';
import BoosterPackModal from './BoosterPackModal';
import CardOpeningAnimation from './CardOpeningAnimation';
import Real3DViewer from './Real3DViewer';

const NewGameLayout: React.FC = () => {
  const { state, buySeedPackWithSpecificItem } = useGame();
  const [isFarmSetupOpen, setIsFarmSetupOpen] = useState(false);
  const [isBoosterPackOpen, setIsBoosterPackOpen] = useState(false);
  const [isCardOpeningOpen, setIsCardOpeningOpen] = useState(false);
  const [openingQuantity, setOpeningQuantity] = useState(1);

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


  const calculateGrowPower = (seedType: number, rarity: number): number => {
    const basePower = [10, 25, 50, 100, 250][seedType] || 10;
    const rarityMultiplier = [1, 2, 4, 8, 16][rarity] || 1;
    return basePower * rarityMultiplier;
  };


  const handleBuyPack = () => {
    setIsBoosterPackOpen(true);
  };

  const handleOpenPack = (quantity: number) => {
    setOpeningQuantity(quantity);
    setIsCardOpeningOpen(true);
  };

  const handleCardOpeningComplete = (results: any[]) => {
    // Add all results to inventory
    results.forEach((result, index) => {
      // Add delay between each card to simulate sequential addition
      setTimeout(() => {
        buySeedPackWithSpecificItem({
          seedType: result.seedType,
          rarity: result.rarity
        });
      }, index * 100); // 100ms delay between each card
    });
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-white">ADDICTED</h1>
              <div className="flex items-center space-x-2 bg-purple-600/20 px-3 py-1 rounded-full">
                <Coins className="w-4 h-4 text-yellow-400" />
                <span className="text-white font-semibold">{state.weedBalance.toLocaleString()} $WEED</span>
              </div>
            </div>
            <button
              onClick={() => setIsFarmSetupOpen(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-200"
            >
              Collection
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - 3D Asset Viewer */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="h-full"
              >
                <Real3DViewer 
                  modelPath="/assets/tungtungsahur.glb"
                  className="h-[800px]"
                />
              </motion.div>
            </div>

            {/* Right Column - Game Content */}
            <div className="space-y-6">
              {/* Farm Overview */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-gray-900/50 to-purple-900/50 backdrop-blur-sm rounded-2xl border border-purple-500/20 p-6"
              >
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Zap className="w-6 h-6 text-purple-400 mr-2" />
                  Farm Overview
                </h2>
                
                {/* Farm Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-black/20 rounded-lg p-4">
                    <p className="text-gray-400 text-sm">Total Plants</p>
                    <p className="text-2xl font-bold text-white">{state.farm?.plants.length || 0}</p>
                  </div>
                  <div className="bg-black/20 rounded-lg p-4">
                    <p className="text-gray-400 text-sm">Grow Power</p>
                    <p className="text-2xl font-bold text-white">{state.totalGrowPower.toLocaleString()}</p>
                  </div>
                </div>

                {/* Detailed Farm Information */}
                <div className="space-y-4">
                  <div className="bg-black/20 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Farm Level:</span>
                      <span className="text-white font-bold">Level {state.farm?.level || 1}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Plant Capacity:</span>
                      <span className="text-white font-bold">{state.farm?.capacity || 4}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Network Share:</span>
                      <span className="text-white font-bold">0.0022%</span>
                    </div>
                  </div>

                  <div className="bg-black/20 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Farming $WEED per day:</span>
                      <span className="text-white font-bold">387.90</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Total Claimed $WEED:</span>
                      <span className="text-white font-bold">389.40</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Next halving:</span>
                      <span className="text-white font-bold">3D 7H 16M 30S</span>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-gray-400 text-xs mb-2">ESTIMATE (CHANGES WITH OTHER PLAYERS' GROW POWER)</p>
                    <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105">
                      Claim $WEED
                    </button>
                  </div>
                </div>
              </motion.div>


              {/* Mystery Seed Packs */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-gradient-to-br from-gray-900/50 to-purple-900/50 backdrop-blur-sm rounded-2xl border border-purple-500/20 p-6"
              >
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Gift className="w-6 h-6 text-purple-400 mr-2" />
                  Mystery Seed Packs
                </h2>
                <div className="text-center">
                  <div className="bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-2xl p-8 mb-6">
                    <div className="flex justify-center mb-4">
                      <img
                        src="/assets/Pack image.webp"
                        alt="Mystery Pack"
                        className="w-24 h-32 object-cover rounded-xl"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Mystery Pack</h3>
                    <p className="text-gray-300 mb-4">Contains 1 random seed with varying rarity</p>
                    <p className="text-2xl font-bold text-purple-400 mb-6">300 $WEED</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleBuyPack}
                    disabled={state.weedBalance < 300}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg transition-all duration-200"
                  >
                    Buy Pack
                  </motion.button>
                </div>
              </motion.div>

              {/* Recent Collection */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-br from-gray-900/50 to-purple-900/50 backdrop-blur-sm rounded-2xl border border-purple-500/20 p-6"
              >
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Star className="w-6 h-6 text-purple-400 mr-2" />
                  Recent Collection
                </h2>
                <div className={`space-y-3 ${state.seedPacks.length > 3 ? 'max-h-64 overflow-y-auto pr-2 custom-scrollbar' : ''}`}>
                  {state.seedPacks.length === 0 ? (
                    <p className="text-gray-400 text-center py-4">No strains collected yet</p>
                  ) : (
                    state.seedPacks.slice(-6).map((pack, index) => (
                      <div key={pack.id} className="bg-black/20 rounded-lg p-3 flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center relative overflow-hidden">
                          <img
                            src={`/assets/card_${String(pack.seedType + 1).padStart(2, '0')}.webp`}
                            alt={getSeedTypeName(pack.seedType)}
                            className="w-full h-full object-cover rounded-lg"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                              if (nextElement) {
                                nextElement.style.display = 'flex';
                              }
                            }}
                          />
                          <span className="text-lg absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg" style={{display: 'none'}}>
                            {getSeedTypeEmoji(pack.seedType)}
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium">{getSeedTypeName(pack.seedType)}</p>
                          <p className={`text-sm ${getRarityColor(pack.rarity)}`}>{getRarityName(pack.rarity)}</p>
                          <p className="text-gray-400 text-xs">#{String(pack.seedType + 1).padStart(3, '0')}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-yellow-400 font-bold text-sm">GROW POWER</p>
                          <p className="text-white font-bold">{calculateGrowPower(pack.seedType, pack.rarity).toLocaleString()}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                {state.seedPacks.length > 3 && (
                  <div className="mt-3 text-center">
                    <p className="text-gray-400 text-xs">Scroll to see more items</p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </main>


      {/* Farm Setup Modal */}
      <FarmSetupModal 
        isOpen={isFarmSetupOpen} 
        onClose={() => setIsFarmSetupOpen(false)}
        seedPacks={state.seedPacks.map(pack => ({
          ...pack,
          owner: pack.owner.toString()
        }))}
        onConfirmSetup={(selectedCards) => {
          console.log('Farm setup confirmed with cards:', selectedCards);
          // Here you would implement the logic to update the farm with selected cards
        }}
      />

      {/* Booster Pack Modal */}
      <BoosterPackModal
        isOpen={isBoosterPackOpen}
        onClose={() => setIsBoosterPackOpen(false)}
        onOpenPack={handleOpenPack}
        weedBalance={state.weedBalance}
      />

      {/* Card Opening Animation */}
      <CardOpeningAnimation
        isOpen={isCardOpeningOpen}
        onClose={() => setIsCardOpeningOpen(false)}
        quantity={openingQuantity}
        onComplete={handleCardOpeningComplete}
      />
    </div>
  );
};

export default NewGameLayout;