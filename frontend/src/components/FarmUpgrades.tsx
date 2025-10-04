import React from 'react';
import { useGame } from '../context/GameContext';
import { motion } from 'framer-motion';
import { TrendingUp, Zap, Package, Clock, Coins } from 'lucide-react';

const FarmUpgrades: React.FC = () => {
  const { state, upgradeFarm } = useGame();

  if (!state.farm) return null;

  const upgrades = [
    {
      id: 'capacity',
      name: 'Expand Farm',
      description: 'Increase your farm capacity by 5 slots',
      icon: '🏗️',
      currentValue: state.farm.capacity,
      nextValue: state.farm.capacity + 5,
      cost: state.farm.level * 1000,
      benefit: 'More plants = more grow power',
    },
    {
      id: 'efficiency',
      name: 'Grow Efficiency',
      description: 'Plants grow 20% faster',
      icon: '⚡',
      currentValue: '100%',
      nextValue: '120%',
      cost: state.farm.level * 1500,
      benefit: 'Faster harvest times',
    },
    {
      id: 'rarity',
      name: 'Rare Seeds',
      description: 'Higher chance for rare seeds in packs',
      icon: '💎',
      currentValue: `${Math.min(20 + state.farm.level * 5, 50)}%`,
      nextValue: `${Math.min(20 + (state.farm.level + 1) * 5, 50)}%`,
      cost: state.farm.level * 2000,
      benefit: 'Better seed pack odds',
    },
    {
      id: 'rewards',
      name: 'Reward Boost',
      description: 'Increase farming rewards by 15%',
      icon: '💰',
      currentValue: '100%',
      nextValue: '115%',
      cost: state.farm.level * 2500,
      benefit: 'More $WEED per harvest',
    },
  ];

  const canUpgrade = (cost: number) => {
    return state.weedBalance >= cost && 
           state.farm && (Date.now() / 1000 - state.farm.lastUpgrade) >= 86400; // 24 hours
  };

  const getTimeUntilUpgrade = () => {
    if (!state.farm) return null;
    const timeSinceUpgrade = Date.now() / 1000 - state.farm.lastUpgrade;
    const cooldownTime = 86400; // 24 hours
    const remainingTime = cooldownTime - timeSinceUpgrade;
    
    if (remainingTime <= 0) return null;
    
    const hours = Math.floor(remainingTime / 3600);
    const minutes = Math.floor((remainingTime % 3600) / 60);
    
    return `${hours}h ${minutes}m`;
  };

  const timeUntilUpgrade = getTimeUntilUpgrade();

  return (
    <div className="space-y-6">
      {/* Upgrade Header */}
      <div className="glass rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Farm Upgrades</h2>
            <p className="text-gray-300">
              Upgrade your farm to increase efficiency, capacity, and rewards. Each upgrade has a 24-hour cooldown.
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

      {/* Cooldown Warning */}
      {timeUntilUpgrade && (
        <div className="glass border-orange-500/50 bg-orange-500/10 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Clock className="w-5 h-5 text-orange-400" />
            <div>
              <p className="text-orange-200 font-semibold">Upgrade Cooldown Active</p>
              <p className="text-orange-300 text-sm">
                Next upgrade available in: {timeUntilUpgrade}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Current Farm Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-blue-400" />
            <span className="text-gray-300">Level</span>
          </div>
          <p className="text-2xl font-bold text-white">{state.farm.level}</p>
        </div>
        
        <div className="glass rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Package className="w-5 h-5 text-green-400" />
            <span className="text-gray-300">Capacity</span>
          </div>
          <p className="text-2xl font-bold text-white">{state.farm.capacity}</p>
        </div>
        
        <div className="glass rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-yellow-400" />
            <span className="text-gray-300">Grow Power</span>
          </div>
          <p className="text-2xl font-bold text-white">{state.farm.growPower.toLocaleString()}</p>
        </div>
        
        <div className="glass rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Coins className="w-5 h-5 text-weed-green" />
            <span className="text-gray-300">$WEED Balance</span>
          </div>
          <p className="text-2xl font-bold text-white">{state.weedBalance.toLocaleString()}</p>
        </div>
      </div>

      {/* Available Upgrades */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {upgrades.map((upgrade, index) => {
          const canUpgradeThis = canUpgrade(upgrade.cost);
          
          return (
            <motion.div
              key={upgrade.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`
                glass rounded-xl p-6 border-2 transition-all duration-200
                ${canUpgradeThis 
                  ? 'border-weed-green/50 hover:border-weed-green' 
                  : 'border-gray-600 opacity-60'
                }
              `}
            >
              <div className="flex items-start space-x-4">
                <div className="text-3xl">{upgrade.icon}</div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{upgrade.name}</h3>
                  <p className="text-gray-300 text-sm mb-4">{upgrade.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Current:</span>
                      <span className="text-white font-semibold">{upgrade.currentValue}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">After Upgrade:</span>
                      <span className="text-weed-green font-semibold">{upgrade.nextValue}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Benefit:</span>
                      <span className="text-blue-400 text-xs">{upgrade.benefit}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Coins className="w-4 h-4 text-weed-green" />
                      <span className="text-weed-green font-semibold">
                        {upgrade.cost.toLocaleString()} $WEED
                      </span>
                    </div>
                    
                    <button
                      onClick={() => upgradeFarm()}
                      disabled={!canUpgradeThis || state.loading}
                      className={`
                        px-4 py-2 rounded-lg font-semibold transition-all duration-200
                        ${canUpgradeThis
                          ? 'bg-gradient-to-r from-weed-green to-weed-dark hover:from-weed-light hover:to-weed-green text-white'
                          : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        }
                        ${state.loading ? 'opacity-50 cursor-not-allowed' : ''}
                      `}
                    >
                      {state.loading ? 'Upgrading...' : 'Upgrade'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Upgrade Benefits Info */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Upgrade Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-weed-green rounded-full"></div>
              <span className="text-gray-300">Higher farm levels unlock better seed pack odds</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-weed-green rounded-full"></div>
              <span className="text-gray-300">Increased capacity allows more simultaneous plants</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-weed-green rounded-full"></div>
              <span className="text-gray-300">Efficiency upgrades reduce grow times</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-weed-green rounded-full"></div>
              <span className="text-gray-300">Reward boosts increase $WEED earnings</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmUpgrades;
