import React from 'react';
import { useGame } from '../context/GameContext';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Zap, 
  Coins, 
  Clock, 
  Package,
  Leaf,
  Target,
  Award
} from 'lucide-react';

const GameStats: React.FC = () => {
  const { state } = useGame();

  if (!state.farm) return null;

  // Calculate various stats
  const totalPlantsPlanted = state.plants.length;
  const averageGrowPower = state.plants.length > 0 
    ? state.plants.reduce((sum, plant) => sum + plant.growPower, 0) / state.plants.length 
    : 0;
  
  const rarityDistribution = state.plants.reduce((acc, plant) => {
    acc[plant.rarity] = (acc[plant.rarity] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  const seedTypeDistribution = state.plants.reduce((acc, plant) => {
    acc[plant.seedType] = (acc[plant.seedType] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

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

  const getCurrentEmissionRate = () => {
    // Simulate halving mechanism
    const currentTime = Date.now() / 1000;
    const halvingInterval = 604800; // 7 days
    const halvings = Math.floor(currentTime / halvingInterval);
    return Math.max(1, 100 / Math.pow(2, halvings));
  };

  const getNetworkShare = () => {
    if (state.totalGrowPower === 0 || !state.farm) return 0;
    return (state.farm.growPower / state.totalGrowPower) * 100;
  };

  const stats = [
    {
      title: 'Farm Level',
      value: state.farm.level,
      icon: TrendingUp,
      color: 'text-blue-400',
      description: 'Your farm\'s current level'
    },
    {
      title: 'Total Grow Power',
      value: state.farm.growPower.toLocaleString(),
      icon: Zap,
      color: 'text-yellow-400',
      description: 'Your contribution to network'
    },
    {
      title: 'Network Share',
      value: `${getNetworkShare().toFixed(2)}%`,
      icon: Target,
      color: 'text-purple-400',
      description: 'Your share of total network power'
    },
    {
      title: '$WEED Balance',
      value: state.weedBalance.toLocaleString(),
      icon: Coins,
      color: 'text-weed-green',
      description: 'Your current $WEED tokens'
    },
    {
      title: 'Plants Growing',
      value: state.plants.length,
      icon: Leaf,
      color: 'text-green-400',
      description: 'Currently growing plants'
    },
    {
      title: 'Seed Packs Owned',
      value: state.seedPacks.length,
      icon: Package,
      color: 'text-orange-400',
      description: 'Unopened seed packs'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-xl p-6"
          >
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-lg bg-gray-800`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-gray-300 text-sm">{stat.title}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-gray-400 text-xs">{stat.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Network Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Network Stats */}
        <div className="glass rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-blue-400" />
            Network Statistics
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Total Network Grow Power</span>
              <span className="text-white font-semibold">
                {state.totalGrowPower.toLocaleString()}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Current Emission Rate</span>
              <span className="text-weed-green font-semibold">
                {getCurrentEmissionRate().toFixed(2)} $WEED/block
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Your Network Share</span>
              <span className="text-purple-400 font-semibold">
                {getNetworkShare().toFixed(2)}%
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Farm Capacity</span>
              <span className="text-white font-semibold">
                {state.plants.length}/{state.farm.capacity}
              </span>
            </div>
          </div>
        </div>

        {/* Plant Distribution */}
        <div className="glass rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            <Leaf className="w-5 h-5 mr-2 text-green-400" />
            Plant Distribution
          </h3>
          
          <div className="space-y-3">
            {Object.entries(rarityDistribution).map(([rarity, count]) => (
              <div key={rarity} className="flex items-center justify-between">
                <span className={`text-sm ${getRarityColor(parseInt(rarity))}`}>
                  {getRarityName(parseInt(rarity))}
                </span>
                <span className="text-white font-semibold">{count}</span>
              </div>
            ))}
            
            {Object.keys(rarityDistribution).length === 0 && (
              <p className="text-gray-400 text-sm">No plants yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Seed Type Distribution */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <Award className="w-5 h-5 mr-2 text-yellow-400" />
          Seed Type Collection
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[0, 1, 2, 3, 4].map((seedType) => {
            const count = seedTypeDistribution[seedType] || 0;
            return (
              <div key={seedType} className="text-center">
                <div className="text-3xl mb-2">{getSeedTypeEmoji(seedType)}</div>
                <h4 className="text-white font-semibold text-sm">
                  {getSeedTypeName(seedType)}
                </h4>
                <p className="text-gray-400 text-xs">{count} plants</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievement Progress */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <Target className="w-5 h-5 mr-2 text-purple-400" />
          Achievement Progress
        </h3>
        
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300">First Harvest</span>
              <span className="text-white font-semibold">
                {state.plants.length > 0 ? '✅' : '⏳'}
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-weed-green to-weed-dark h-2 rounded-full"
                style={{ width: state.plants.length > 0 ? '100%' : '0%' }}
              />
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300">Level 5 Farmer</span>
              <span className="text-white font-semibold">
                {state.farm.level >= 5 ? '✅' : '⏳'}
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                style={{ width: `${Math.min(100, (state.farm.level / 5) * 100)}%` }}
              />
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300">1000 $WEED Earned</span>
              <span className="text-white font-semibold">
                {state.weedBalance >= 1000 ? '✅' : '⏳'}
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-2 rounded-full"
                style={{ width: `${Math.min(100, (state.weedBalance / 1000) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameStats;
