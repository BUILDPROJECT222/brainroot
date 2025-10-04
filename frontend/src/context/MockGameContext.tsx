import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';

// Mock game state interface (same as real one)
interface GameState {
  farm: Farm | null;
  plants: Plant[];
  seedPacks: SeedPack[];
  weedBalance: number;
  totalGrowPower: number;
  gameState: GameStateData | null;
  loading: boolean;
  error: string | null;
}

interface Farm {
  owner: PublicKey;
  growPower: number;
  level: number;
  capacity: number;
  lastUpgrade: number;
  lastClaim: number;
  plants: PublicKey[];
}

interface Plant {
  owner: PublicKey;
  seedType: number;
  rarity: number;
  plantedAt: number;
  growPower: number;
}

interface SeedPack {
  id: string;
  owner: PublicKey;
  seedType: number;
  rarity: number;
  opened: boolean;
  plantedAt: number;
}

interface GameStateData {
  authority: PublicKey;
  weedMint: PublicKey;
  totalGrowPower: number;
  baseEmissionRate: number;
  lastHalving: number;
  halvingInterval: number;
}

// Action types
type GameAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_FARM'; payload: Farm | null }
  | { type: 'SET_PLANTS'; payload: Plant[] }
  | { type: 'SET_SEED_PACKS'; payload: SeedPack[] }
  | { type: 'SET_WEED_BALANCE'; payload: number }
  | { type: 'SET_TOTAL_GROW_POWER'; payload: number }
  | { type: 'SET_GAME_STATE'; payload: GameStateData | null }
  | { type: 'ADD_PLANT'; payload: Plant }
  | { type: 'REMOVE_PLANT'; payload: PublicKey }
  | { type: 'ADD_SEED_PACK'; payload: SeedPack }
  | { type: 'UPDATE_SEED_PACK'; payload: SeedPack };

// Initial state
const initialState: GameState = {
  farm: null,
  plants: [],
  seedPacks: [],
  weedBalance: 1000, // Start with some WEED for testing
  totalGrowPower: 50000,
  gameState: null,
  loading: false,
  error: null,
};

// Reducer
function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_FARM':
      return { ...state, farm: action.payload };
    case 'SET_PLANTS':
      return { ...state, plants: action.payload };
    case 'SET_SEED_PACKS':
      return { ...state, seedPacks: action.payload };
    case 'SET_WEED_BALANCE':
      return { ...state, weedBalance: action.payload };
    case 'SET_TOTAL_GROW_POWER':
      return { ...state, totalGrowPower: action.payload };
    case 'SET_GAME_STATE':
      return { ...state, gameState: action.payload };
    case 'ADD_PLANT':
      return { ...state, plants: [...state.plants, action.payload] };
    case 'REMOVE_PLANT':
      return { ...state, plants: state.plants.filter(p => !p.owner.equals(action.payload)) };
    case 'ADD_SEED_PACK':
      return { ...state, seedPacks: [...state.seedPacks, action.payload] };
    case 'UPDATE_SEED_PACK':
      return {
        ...state,
        seedPacks: state.seedPacks.map(pack =>
          pack.owner.equals(action.payload.owner) ? action.payload : pack
        ),
      };
    default:
      return state;
  }
}

// Context
const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  // Game actions
  createFarm: () => Promise<void>;
  plantSeed: (seedType: number, rarity: number) => Promise<void>;
  harvestPlant: (plantKey: PublicKey) => Promise<void>;
  buySeedPack: () => Promise<void>;
  buySeedPackWithSpecificItem: (specificItem: {seedType: number, rarity: number}) => Promise<void>;
  openSeedPack: (packKey: PublicKey) => Promise<void>;
  upgradeFarm: () => Promise<void>;
  claimRewards: () => Promise<void>;
  refreshGameData: () => Promise<void>;
} | null>(null);

// Provider component
export function MockGameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const { publicKey, connected } = useWallet();

  // Initialize with some default data for demo mode
  useEffect(() => {
    if (!state.farm && !state.loading) {
      // Set some initial demo data
      dispatch({ type: 'SET_WEED_BALANCE', payload: 1000 });
      dispatch({ type: 'SET_TOTAL_GROW_POWER', payload: 50000 });
    }
  }, [state.farm, state.loading]);

  // Game actions (mock implementations)
  const createFarm = async () => {
    if (!publicKey) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const farm: Farm = {
        owner: publicKey,
        growPower: 0,
        level: 1,
        capacity: 10,
        lastUpgrade: 0,
        lastClaim: Date.now() / 1000,
        plants: [],
      };
      
      dispatch({ type: 'SET_FARM', payload: farm });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to create farm' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const plantSeed = async (seedType: number, rarity: number) => {
    if (!publicKey || !state.farm) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const plant: Plant = {
        owner: publicKey,
        seedType,
        rarity,
        plantedAt: Date.now() / 1000,
        growPower: calculateGrowPower(seedType, rarity),
      };
      
      dispatch({ type: 'ADD_PLANT', payload: plant });
      
      // Update farm grow power
      const updatedFarm = {
        ...state.farm,
        growPower: state.farm.growPower + plant.growPower,
        plants: [...state.farm.plants, publicKey],
      };
      dispatch({ type: 'SET_FARM', payload: updatedFarm });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to plant seed' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const harvestPlant = async (plantKey: PublicKey) => {
    if (!publicKey) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const plant = state.plants.find(p => p.owner.equals(plantKey));
      if (plant) {
        const rewards = calculateRewards(plant.growPower, Date.now() / 1000 - plant.plantedAt);
        dispatch({ type: 'SET_WEED_BALANCE', payload: state.weedBalance + rewards });
        dispatch({ type: 'REMOVE_PLANT', payload: plantKey });
        
        // Update farm grow power
        if (state.farm) {
          const updatedFarm = {
            ...state.farm,
            growPower: Math.max(0, state.farm.growPower - plant.growPower),
          };
          dispatch({ type: 'SET_FARM', payload: updatedFarm });
        }
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to harvest plant' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const buySeedPack = async () => {
    if (state.weedBalance < 300) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Deduct 300 WEED
      dispatch({ type: 'SET_WEED_BALANCE', payload: state.weedBalance - 300 });
      
      // Generate random seed pack and immediately open it
      const seedType = Math.floor(Math.random() * 5);
      const rarity = generateRandomRarity(state.farm?.level || 1);
      
      const seedPack: SeedPack = {
        id: `pack_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        owner: publicKey || new PublicKey("11111111111111111111111111111111"), // Fallback for demo
        seedType,
        rarity,
        opened: true, // Immediately opened
        plantedAt: Date.now() / 1000,
      };
      
      dispatch({ type: 'ADD_SEED_PACK', payload: seedPack });
      
      // Show success message
      dispatch({ type: 'SET_ERROR', payload: null });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to buy seed pack' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const buySeedPackWithSpecificItem = async (specificItem: {seedType: number, rarity: number}) => {
    if (state.weedBalance < 300) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Deduct 300 WEED
      dispatch({ type: 'SET_WEED_BALANCE', payload: state.weedBalance - 300 });
      
      // Use the specific item from animation
      const seedPack: SeedPack = {
        id: `pack_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        owner: publicKey || new PublicKey("11111111111111111111111111111111"), // Fallback for demo
        seedType: specificItem.seedType,
        rarity: specificItem.rarity,
        opened: true, // Immediately opened
        plantedAt: Date.now() / 1000,
      };
      
      dispatch({ type: 'ADD_SEED_PACK', payload: seedPack });
      
      // Show success message
      dispatch({ type: 'SET_ERROR', payload: null });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to buy seed pack' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const openSeedPack = async (packKey: PublicKey) => {
    if (!publicKey) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const pack = state.seedPacks.find(p => p.owner.equals(packKey));
      if (pack && !pack.opened) {
        const updatedPack = { ...pack, opened: true };
        dispatch({ type: 'UPDATE_SEED_PACK', payload: updatedPack });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to open seed pack' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const upgradeFarm = async () => {
    if (!publicKey || !state.farm) return;
    
    const upgradeCost = state.farm.level * 1000;
    if (state.weedBalance < upgradeCost) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Deduct upgrade cost
      dispatch({ type: 'SET_WEED_BALANCE', payload: state.weedBalance - upgradeCost });
      
      // Upgrade farm
      const updatedFarm = {
        ...state.farm,
        level: state.farm.level + 1,
        capacity: state.farm.capacity + 5,
        lastUpgrade: Date.now() / 1000,
      };
      dispatch({ type: 'SET_FARM', payload: updatedFarm });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to upgrade farm' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const claimRewards = async () => {
    if (!publicKey || !state.farm) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const timeSinceLastClaim = Date.now() / 1000 - state.farm.lastClaim;
      const rewards = calculateFarmingRewards(state.farm.growPower, timeSinceLastClaim);
      
      if (rewards > 0) {
        dispatch({ type: 'SET_WEED_BALANCE', payload: state.weedBalance + rewards });
        
        const updatedFarm = {
          ...state.farm,
          lastClaim: Date.now() / 1000,
        };
        dispatch({ type: 'SET_FARM', payload: updatedFarm });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to claim rewards' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const refreshGameData = async () => {
    if (!publicKey) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Simulate some data updates
      dispatch({ type: 'SET_WEED_BALANCE', payload: state.weedBalance + Math.floor(Math.random() * 100) });
      dispatch({ type: 'SET_TOTAL_GROW_POWER', payload: state.totalGrowPower + Math.floor(Math.random() * 1000) });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to refresh data' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Helper functions
  const calculateGrowPower = (seedType: number, rarity: number): number => {
    const basePower = [10, 25, 50, 100, 250][seedType] || 10;
    const rarityMultiplier = [1, 2, 4, 8, 16][rarity] || 1;
    return basePower * rarityMultiplier;
  };

  const calculateRewards = (growPower: number, growTime: number): number => {
    const baseRate = 100;
    return Math.floor((growPower * baseRate * growTime) / 1000000);
  };

  const calculateFarmingRewards = (growPower: number, timeElapsed: number): number => {
    if (state.totalGrowPower === 0) return 0;
    const playerShare = (growPower * 1000000) / state.totalGrowPower;
    const baseRate = 100;
    return Math.floor((playerShare * baseRate * timeElapsed) / 1000000);
  };

  const generateRandomRarity = (farmLevel: number): number => {
    if (farmLevel > 10) return Math.random() < 0.1 ? 4 : Math.random() < 0.3 ? 3 : 2;
    if (farmLevel > 5) return Math.random() < 0.2 ? 3 : Math.random() < 0.5 ? 2 : 1;
    return Math.random() < 0.3 ? 2 : Math.random() < 0.7 ? 1 : 0;
  };

  const value = {
    state,
    dispatch,
    createFarm,
    plantSeed,
    harvestPlant,
    buySeedPack,
    buySeedPackWithSpecificItem,
    openSeedPack,
    upgradeFarm,
    claimRewards,
    refreshGameData,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

// Hook to use the game context
export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}

