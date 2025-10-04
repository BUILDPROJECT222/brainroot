import React from 'react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useGame } from '../context/MockGameContext';
import { Wallet, Coins, Zap } from 'lucide-react';

const Header: React.FC = () => {
  const { state } = useGame();

  return (
    <header className="glass border-b border-white/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-weed-green to-weed-dark rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">🌿</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Addicted</h1>
                <p className="text-sm text-gray-300">Weed Farm Simulator</p>
              </div>
            </div>
          </div>

          {/* Game Stats */}
          <div className="flex items-center space-x-6">
            {state.farm && (
              <>
                {/* WEED Balance */}
                <div className="flex items-center space-x-2 glass rounded-lg px-4 py-2">
                  <Coins className="w-5 h-5 text-weed-green" />
                  <span className="text-white font-semibold">
                    {state.weedBalance.toLocaleString()} $WEED
                  </span>
                </div>

                {/* Grow Power */}
                <div className="flex items-center space-x-2 glass rounded-lg px-4 py-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  <span className="text-white font-semibold">
                    {state.farm.growPower.toLocaleString()} GP
                  </span>
                </div>

                {/* Farm Level */}
                <div className="flex items-center space-x-2 glass rounded-lg px-4 py-2">
                  <Wallet className="w-5 h-5 text-blue-400" />
                  <span className="text-white font-semibold">
                    Level {state.farm.level}
                  </span>
                </div>
              </>
            )}

            {/* Wallet Button */}
            <WalletMultiButton className="!bg-gradient-to-r from-weed-green to-weed-dark !rounded-lg !px-6 !py-2 !text-white !font-semibold hover:!from-weed-light hover:!to-weed-green transition-all duration-200" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

