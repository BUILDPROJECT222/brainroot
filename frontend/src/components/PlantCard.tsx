import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, Scissors } from 'lucide-react';

interface Plant {
  owner: any;
  seedType: number;
  rarity: number;
  plantedAt: number;
  growPower: number;
}

interface PlantCardProps {
  plant: Plant;
  onHarvest: () => void;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant, onHarvest }) => {
  const getRarityName = (rarity: number) => {
    const names = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
    return names[rarity] || 'Unknown';
  };

  const getRarityColor = (rarity: number) => {
    const colors = ['text-gray-400', 'text-green-400', 'text-blue-400', 'text-purple-400', 'text-yellow-400'];
    return colors[rarity] || 'text-gray-400';
  };

  const getRarityBorder = (rarity: number) => {
    const borders = ['border-gray-500', 'border-green-500', 'border-blue-500', 'border-purple-500', 'border-yellow-500'];
    return borders[rarity] || 'border-gray-500';
  };

  const getSeedTypeName = (seedType: number) => {
    const names = ['Blue Dream', 'OG Kush', 'White Widow', 'Purple Haze', 'Sour Diesel'];
    return names[seedType] || 'Unknown Strain';
  };

  const getSeedTypeEmoji = (seedType: number) => {
    const emojis = ['🌿', '🍃', '🌱', '🌾', '🌳'];
    return emojis[seedType] || '🌿';
  };

  const getGrowthStage = (plantedAt: number) => {
    const now = Date.now() / 1000;
    const age = now - plantedAt;
    
    if (age < 60) return { stage: 'Seedling', emoji: '🌱', color: 'text-green-300' };
    if (age < 300) return { stage: 'Growing', emoji: '🌿', color: 'text-green-400' };
    if (age < 600) return { stage: 'Flowering', emoji: '🌸', color: 'text-purple-400' };
    return { stage: 'Ready', emoji: '🌿', color: 'text-weed-green' };
  };

  const growthStage = getGrowthStage(plant.plantedAt);
  const isReady = growthStage.stage === 'Ready';

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-4 border-2 ${getRarityBorder(plant.rarity)}
        ${isReady ? 'plant-glow' : ''}
      `}
    >
      {/* Rarity Badge */}
      <div className="absolute -top-2 -right-2 bg-gray-900 rounded-full px-2 py-1 text-xs font-semibold">
        <span className={getRarityColor(plant.rarity)}>
          {getRarityName(plant.rarity)}
        </span>
      </div>

      {/* Plant Emoji */}
      <div className="text-center mb-4">
        <motion.div
          animate={isReady ? { 
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          } : {}}
          transition={{ 
            duration: 2,
            repeat: isReady ? Infinity : 0,
            repeatType: "reverse"
          }}
          className="text-4xl"
        >
          {growthStage.emoji}
        </motion.div>
      </div>

      {/* Plant Info */}
      <div className="space-y-2">
        <h4 className="font-semibold text-white text-center">
          {getSeedTypeName(plant.seedType)}
        </h4>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Stage:</span>
          <span className={growthStage.color}>{growthStage.stage}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Grow Power:</span>
          <span className="text-weed-green font-semibold flex items-center">
            <Zap className="w-3 h-3 mr-1" />
            {plant.growPower}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Age:</span>
          <span className="text-white flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            {Math.floor((Date.now() / 1000 - plant.plantedAt) / 60)}m
          </span>
        </div>
      </div>

      {/* Harvest Button */}
      {isReady && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onHarvest}
          className="w-full mt-4 bg-gradient-to-r from-weed-green to-weed-dark hover:from-weed-light hover:to-weed-green text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center"
        >
          <Scissors className="w-4 h-4 mr-2" />
          Harvest
        </motion.button>
      )}

      {/* Growth Progress */}
      {!isReady && (
        <div className="mt-4">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-weed-green to-weed-dark h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ 
                width: `${Math.min(100, ((Date.now() / 1000 - plant.plantedAt) / 600) * 100)}%` 
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <p className="text-xs text-gray-400 text-center mt-1">
            Growing...
          </p>
        </div>
      )}
    </motion.div>
  );
};

export default PlantCard;

