import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';

interface SeedPack {
  id: string;
  seedType: number;
  rarity: number;
  opened: boolean;
  owner: string;
}

interface FarmSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  seedPacks: SeedPack[];
  onConfirmSetup: (selectedCards: SeedPack[]) => void;
}

const FarmSetupModal: React.FC<FarmSetupModalProps> = ({ 
  isOpen, 
  onClose, 
  seedPacks, 
  onConfirmSetup 
}) => {
  const [selectedCards, setSelectedCards] = useState<SeedPack[]>([]);
  const [farmSlots, setFarmSlots] = useState<(SeedPack | null)[]>([null, null, null, null]);

  // Helper functions
  const getRarityName = (rarity: number) => {
    const names = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
    return names[rarity] || 'Unknown';
  };

  const getRarityColor = (rarity: number) => {
    const colors = ['text-gray-400', 'text-green-400', 'text-blue-400', 'text-purple-400', 'text-yellow-400'];
    return colors[rarity] || 'text-gray-400';
  };

  const getSeedTypeName = (seedType: number) => {
    const names = ['OG Kush', 'Blue Dream', 'Sour Diesel', 'Girl Scout Cookies', 'Gorilla Glue', 'Unicorn Poop', 'Granddaddy Purple', 'Super Lemon Haze', 'Godfather OG'];
    return names[seedType] || 'Unknown Strain';
  };


  const calculateGrowPower = (seedType: number, rarity: number): number => {
    const basePower = [100, 180, 300, 420, 1000, 5000, 15000, 30000, 300000][seedType] || 100;
    const rarityMultiplier = [1, 1.5, 2, 3, 5][rarity] || 1;
    return Math.floor(basePower * rarityMultiplier);
  };

  const getCardImage = (seedType: number) => {
    const cardImages = [
      '/assets/card_01.webp', // OG Kush
      '/assets/card_02.webp', // Blue Dream
      '/assets/card_03.webp', // Sour Diesel
      '/assets/card_05.webp', // Gorilla Glue
    ];
    return cardImages[seedType % cardImages.length] || cardImages[0];
  };

  const handleCardSelect = (card: SeedPack) => {
    if (selectedCards.includes(card)) {
      setSelectedCards(selectedCards.filter(c => c.id !== card.id));
    } else if (selectedCards.length < 4) {
      setSelectedCards([...selectedCards, card]);
    }
  };

  const handleSlotDrop = (slotIndex: number, card: SeedPack) => {
    const newSlots = [...farmSlots];
    newSlots[slotIndex] = card;
    setFarmSlots(newSlots);
  };

  const handleSlotRemove = (slotIndex: number) => {
    const newSlots = [...farmSlots];
    newSlots[slotIndex] = null;
    setFarmSlots(newSlots);
  };

  const handleConfirm = () => {
    const validSlots = farmSlots.filter(slot => slot !== null) as SeedPack[];
    onConfirmSetup(validSlots);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="bg-gradient-to-br from-gray-900/95 to-purple-900/95 backdrop-blur-sm rounded-2xl p-6 max-w-5xl w-full border border-purple-500/20 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">Farm Setup</h2>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Side - Farm Setup */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
                <h3 className="text-2xl font-bold text-white mb-4">FARM SETUP</h3>
                
                {/* Farm Info */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Farm Level:</span>
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Plant Capacity:</span>
                    <span className="text-white font-bold">4</span>
                  </div>
                </div>

                {/* Farm Slots */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {farmSlots.map((slot, index) => (
                    <div
                      key={index}
                      className="aspect-[3/4] bg-gradient-to-br from-gray-700/30 to-gray-800/30 rounded-xl border-2 border-dashed border-gray-600 flex items-center justify-center relative overflow-hidden"
                      onDrop={(e) => {
                        e.preventDefault();
                        const cardData = e.dataTransfer.getData('card');
                        if (cardData) {
                          const card = JSON.parse(cardData);
                          handleSlotDrop(index, card);
                        }
                      }}
                      onDragOver={(e) => e.preventDefault()}
                    >
                      {slot ? (
                        <div className="relative w-full h-full">
                          <img
                            src={getCardImage(slot.seedType)}
                            alt={getSeedTypeName(slot.seedType)}
                            className="w-full h-full object-cover rounded-xl"
                          />
                          <div className="absolute inset-0 bg-black/20 rounded-xl"></div>
                          <div className="absolute bottom-2 left-2 right-2">
                            <div className="text-white font-bold text-sm">
                              {getSeedTypeName(slot.seedType)}
                            </div>
                            <div className="text-white text-xs">
                              #{String(slot.seedType + 1).padStart(3, '0')}
                            </div>
                            <div className="text-yellow-400 text-xs font-bold">
                              GROW POWER: {calculateGrowPower(slot.seedType, slot.rarity).toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => handleSlotRemove(index)}
                            className="absolute top-2 right-2 w-6 h-6 bg-red-600/80 hover:bg-red-600 rounded-full flex items-center justify-center"
                          >
                            <X className="w-3 h-3 text-white" />
                          </button>
                        </div>
                      ) : (
                        <div className="text-center text-gray-500">
                          <div className="text-4xl mb-2">🌱</div>
                          <div className="text-sm">Empty Slot</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Confirm Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleConfirm}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-4 rounded-xl transition-all duration-200"
                >
                  Confirm
                </motion.button>
              </div>
            </div>

            {/* Right Side - Strain Collection */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
                <h3 className="text-2xl font-bold text-white mb-6">STRAIN COLLECTION</h3>
                
                {/* Group by rarity */}
                {[4, 3, 2, 1, 0].map(rarity => {
                  const cardsOfRarity = seedPacks.filter(pack => pack.rarity === rarity);
                  if (cardsOfRarity.length === 0) return null;

                  return (
                    <div key={rarity} className="mb-6">
                      <h4 className="text-lg font-bold text-white mb-3 uppercase">
                        {getRarityName(rarity)}
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        {cardsOfRarity.map((pack) => (
                          <motion.div
                            key={pack.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            draggable
                            onDragStart={(e) => {
                              const dragEvent = e as unknown as React.DragEvent;
                              if (dragEvent.dataTransfer) {
                                dragEvent.dataTransfer.setData('card', JSON.stringify(pack));
                              }
                            }}
                            onClick={() => handleCardSelect(pack)}
                            className={`relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer transition-all duration-200 ${
                              selectedCards.includes(pack) ? 'ring-4 ring-purple-500' : ''
                            }`}
                          >
                            <img
                              src={getCardImage(pack.seedType)}
                              alt={getSeedTypeName(pack.seedType)}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/30"></div>
                            
                            {/* Card Info */}
                            <div className="absolute bottom-2 left-2 right-2">
                              <div className="text-white font-bold text-sm">
                                {getSeedTypeName(pack.seedType)}
                              </div>
                              <div className="text-white text-xs">
                                #{String(pack.seedType + 1).padStart(3, '0')}
                              </div>
                              <div className="text-yellow-400 text-xs font-bold">
                                GROW POWER: {calculateGrowPower(pack.seedType, pack.rarity).toLocaleString()}
                              </div>
                              <div className={`text-xs font-bold ${getRarityColor(pack.rarity)}`}>
                                {getRarityName(pack.rarity).toUpperCase()}
                              </div>
                              <div className="text-white text-xs">
                                X 1
                              </div>
                            </div>

                            {/* Selection indicator */}
                            {selectedCards.includes(pack) && (
                              <div className="absolute top-2 right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                <Check className="w-4 h-4 text-white" />
                              </div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FarmSetupModal;
