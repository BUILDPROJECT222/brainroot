import React from 'react';
import { useGame } from '../context/GameContext';
import PlantCard from './PlantCard';
import { motion } from 'framer-motion';
import { Plus, Zap, Clock, Coins } from 'lucide-react';

const FarmView: React.FC = () => {
  const { state, plantSeed, harvestPlant, claimRewards } = useGame();

  if (!state.farm) return null;

  const handlePlantSeed = () => {
    const seedType = Math.floor(Math.random() * 5);
    const rarity = Math.floor(Math.random() * 5);
    plantSeed(seedType, rarity);
  };

  const handleClaimRewards = () => {
    claimRewards();
  };

  const getRarityName = (rarity: number) => {
    const names = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
    return names[rarity] || 'Unknown';
  };

  const getRarityColor = (rarity: number) => {
    const colors = ['text-gray-400', 'text-green-400', 'text-blue-400', 'text-purple-400', 'text-yellow-400'];
    return colors[rarity] || 'text-gray-400';
  };

  return (
    <div className="space-y-6">
      {/* Farm Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Farm Stats */}
        <div className="glass rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Farm Stats</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Level</span>
              <span className="text-white font-semibold">{state.farm.level}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Capacity</span>
              <span className="text-white font-semibold">
                {state.plants.length}/{state.farm.capacity}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Grow Power</span>
              <span className="text-weed-green font-semibold flex items-center">
                <Zap className="w-4 h-4 mr-1" />
                {state.farm.growPower.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Rewards */}
        <div className="glass rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Rewards</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">$WEED Balance</span>
              <span className="text-weed-green font-semibold flex items-center">
                <Coins className="w-4 h-4 mr-1" />
                {state.weedBalance.toLocaleString()}
              </span>
            </div>
            <button
              onClick={handleClaimRewards}
              disabled={state.loading}
              className="w-full bg-gradient-to-r from-weed-green to-weed-dark hover:from-weed-light hover:to-weed-green text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state.loading ? 'Claiming...' : 'Claim Rewards'}
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button
              onClick={handlePlantSeed}
              disabled={state.loading || state.plants.length >= state.farm.capacity}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Plant Seed
            </button>
            <div className="text-xs text-gray-400 text-center">
              Plant a random seed to start growing
            </div>
          </div>
        </div>
      </div>

      {/* Plants Grid */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Your Plants</h3>
        
        {state.plants.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-700 rounded-full flex items-center justify-center">
              <span className="text-2xl">🌱</span>
            </div>
            <p className="text-gray-400 text-lg">No plants yet</p>
            <p className="text-gray-500 text-sm">Plant your first seed to start growing!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {state.plants.map((plant, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <PlantCard
                  plant={plant}
                  onHarvest={() => harvestPlant(plant.owner)}
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Empty slots */}
        {state.plants.length < state.farm.capacity && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
            {Array.from({ length: state.farm.capacity - state.plants.length }).map((_, index) => (
              <motion.div
                key={`empty-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: (state.plants.length + index) * 0.1 }}
                className="aspect-square bg-gray-800/50 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center hover:border-weed-green/50 transition-colors duration-200 cursor-pointer"
                onClick={handlePlantSeed}
              >
                <div className="text-center">
                  <Plus className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                  <span className="text-gray-500 text-sm">Empty Slot</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmView;

