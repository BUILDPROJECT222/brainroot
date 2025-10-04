import React, { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useGame } from '../context/MockGameContext';
import FarmView from './FarmView';
import SeedPackShop from './SeedPackShop';
import FarmUpgrades from './FarmUpgrades';
import GameStats from './GameStats';
import DemoMode from './DemoMode';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/Tabs';
import { Home, Package, TrendingUp, BarChart3 } from 'lucide-react';

const GameInterface: React.FC = () => {
  const { connected } = useWallet();
  const { state, createFarm } = useGame();
  const [activeTab, setActiveTab] = useState('farm');

  if (!connected) {
    return <DemoMode />;
  }

  if (!state.farm) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-weed-green to-weed-dark rounded-full flex items-center justify-center">
            <span className="text-4xl">🌱</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Start Your Farm</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-md mx-auto">
            Create your first weed farm and begin your journey to becoming the ultimate grower.
          </p>
          <button
            onClick={createFarm}
            disabled={state.loading}
            className="bg-gradient-to-r from-weed-green to-weed-dark hover:from-weed-light hover:to-weed-green text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {state.loading ? 'Creating Farm...' : 'Create Farm'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Error Display */}
      {state.error && (
        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
          <p className="text-red-200">{state.error}</p>
        </div>
      )}

      {/* Main Game Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 glass mb-8">
          <TabsTrigger value="farm" className="flex items-center space-x-2">
            <Home className="w-4 h-4" />
            <span>Farm</span>
          </TabsTrigger>
          <TabsTrigger value="shop" className="flex items-center space-x-2">
            <Package className="w-4 h-4" />
            <span>Seed Packs</span>
          </TabsTrigger>
          <TabsTrigger value="upgrades" className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4" />
            <span>Upgrades</span>
          </TabsTrigger>
          <TabsTrigger value="stats" className="flex items-center space-x-2">
            <BarChart3 className="w-4 h-4" />
            <span>Stats</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="farm" className="mt-0">
          <FarmView />
        </TabsContent>

        <TabsContent value="shop" className="mt-0">
          <SeedPackShop />
        </TabsContent>

        <TabsContent value="upgrades" className="mt-0">
          <FarmUpgrades />
        </TabsContent>

        <TabsContent value="stats" className="mt-0">
          <GameStats />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default GameInterface;
