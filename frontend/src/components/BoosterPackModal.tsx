import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Package } from 'lucide-react';

interface BoosterPackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPack: (quantity: number) => void;
  weedBalance: number;
}

const BoosterPackModal: React.FC<BoosterPackModalProps> = ({ 
  isOpen, 
  onClose, 
  onOpenPack,
  weedBalance 
}) => {
  const [quantity, setQuantity] = useState(1);
  const maxQuantity = Math.min(10, Math.floor(weedBalance / 300));

  const totalCost = quantity * 300;
  const canAfford = weedBalance >= totalCost;

  const handleConfirm = () => {
    if (canAfford) {
      onOpenPack(quantity);
      onClose();
    }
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
          className="bg-gradient-to-br from-gray-900/95 to-purple-900/95 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full border border-purple-500/20"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <Package className="w-6 h-6 text-purple-400 mr-2" />
              BOOSTER PACK
            </h2>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Pack Image */}
          <div className="flex justify-center mb-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <img
                src="/assets/Pack image.webp"
                alt="Booster Pack"
                className="w-32 h-40 object-cover rounded-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl"></div>
            </motion.div>
          </div>

          {/* Pricing Info */}
          <div className="text-center mb-6">
            <p className="text-white text-lg mb-2">1 Pack = 300 $WEED</p>
          </div>

          {/* Quantity Slider */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300">Quantity:</span>
              <span className="text-white font-bold">{quantity} Pack{quantity > 1 ? 's' : ''}</span>
            </div>
            
            <input
              type="range"
              min="1"
              max={maxQuantity}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #8b5cf6 0%, #8b5cf6 ${(quantity / maxQuantity) * 100}%, #374151 ${(quantity / maxQuantity) * 100}%, #374151 100%)`
              }}
            />
            
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>1 Pack</span>
              <span>{maxQuantity} Packs (Max {maxQuantity} Packs / Day)</span>
            </div>
          </div>

          {/* Total Cost */}
          <div className="text-center mb-6">
            <p className="text-2xl font-bold text-purple-400">
              Total: {totalCost.toLocaleString()} $WEED
            </p>
          </div>

          {/* Confirm Button */}
          <motion.button
            whileHover={{ scale: canAfford ? 1.02 : 1 }}
            whileTap={{ scale: canAfford ? 0.98 : 1 }}
            onClick={handleConfirm}
            disabled={!canAfford}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
              canAfford
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white'
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
            }`}
          >
            Confirm
          </motion.button>

          {/* Error Messages */}
          {!canAfford && (
            <div className="mt-4 space-y-1">
              <p className="text-red-400 text-sm text-center">
                Purchase may fail during congestion. Please wait and try again.
              </p>
              <p className="text-red-400 text-sm text-center">
                You need more $WEED to complete this purchase.
              </p>
            </div>
          )}

          {/* WEED Balance */}
          <div className="mt-6 p-3 bg-gray-800/50 rounded-lg">
            <label className="block text-gray-300 text-sm mb-1">$WEED Balance:</label>
            <input
              type="text"
              value={weedBalance.toLocaleString()}
              readOnly
              className="w-full bg-transparent text-white font-bold text-lg border-none outline-none"
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BoosterPackModal;
