# Addicted - Weed Farm Simulator

A Web3 weed farming simulation game built on Solana, inspired by Bitcoin mining mechanics but reimagined as an on-chain weed farming system.

## 🌿 Game Overview

Addicted is a drug dealing simulation game where players build their own weed farm, grow and trade strains, fully on chain. Unlike memecoin games where you just buy the token, in Addicted you earn the in-game currency $WEED by actually running your farm.

### Key Features

- **$WEED Token Economy**: Earn $WEED by farming, use it to buy seed packs and upgrades
- **Grow Power System**: Each plant contributes to your Grow Power (like Bitcoin's hashpower)
- **Block-based Rewards**: $WEED emissions distributed proportionally to your network share
- **Halving Mechanism**: Rewards halve every 7 days, similar to Bitcoin
- **Mystery Seed Packs**: Buy packs with $WEED to get random seeds of varying rarities
- **Farm Upgrades**: Increase capacity, efficiency, and unlock better seed odds
- **Rarity System**: Common, Uncommon, Rare, Epic, and Legendary seeds

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Rust (latest stable)
- Solana CLI tools
- Anchor framework

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd addicted-weed-farm
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Build the Solana program**
   ```bash
   npm run build
   ```

4. **Deploy to devnet**
   ```bash
   npm run deploy
   ```

5. **Start the frontend**
   ```bash
   npm run frontend:dev
   ```

## 🎮 How to Play

1. **Connect Wallet**: Connect your Solana wallet (Phantom, Solflare, etc.)
2. **Create Farm**: Initialize your first weed farm
3. **Plant Seeds**: Start growing plants to earn Grow Power
4. **Buy Seed Packs**: Use $WEED to buy mystery seed packs
5. **Upgrade Farm**: Improve your farm's capacity and efficiency
6. **Claim Rewards**: Harvest plants and claim farming rewards
7. **Build Empire**: Grow your farm and dominate the network

## 🏗️ Architecture

### Solana Program (`programs/addicted-weed-farm/`)

- **Game State**: Manages global game parameters and $WEED token
- **Farm System**: Player farms with grow power and upgrades
- **Plant System**: Individual plants with growth mechanics
- **Seed Pack System**: Mystery packs with rarity distribution
- **Reward System**: Block-based emissions with halving

### Frontend (`frontend/`)

- **React + TypeScript**: Modern web interface
- **Tailwind CSS**: Beautiful, responsive design
- **Framer Motion**: Smooth animations and transitions
- **Solana Wallet Integration**: Seamless wallet connectivity
- **Game Context**: State management for game data

## 🎯 Game Mechanics

### $WEED Token
- **Utility Currency**: Used for seed packs, upgrades, and burned on purchases
- **Earning**: Distributed through farming and plant harvesting
- **Burning**: All in-game purchases burn $WEED, keeping the system self-sustaining

### Grow Power
- **Calculation**: Based on plant type and rarity
- **Network Share**: Your percentage of total network grow power
- **Rewards**: Proportional to your network share

### Seed Packs
- **Cost**: 300 $WEED per pack
- **Contents**: 1 random seed with varying rarity
- **Rarity Odds**: Improved by farm level

### Farm Upgrades
- **Capacity**: Increase plant slots
- **Efficiency**: Faster growth times
- **Rarity**: Better seed pack odds
- **Rewards**: Increased $WEED earnings
- **Cooldown**: 24 hours between upgrades

## 🔧 Development

### Project Structure
```
├── programs/
│   └── addicted-weed-farm/     # Solana program
├── frontend/                   # React frontend
├── tests/                      # Program tests
├── Anchor.toml                 # Anchor configuration
├── Cargo.toml                  # Rust dependencies
└── package.json               # Node.js dependencies
```

### Key Commands
- `anchor build`: Build the Solana program
- `anchor test`: Run program tests
- `anchor deploy`: Deploy to devnet
- `npm run frontend:dev`: Start development server
- `npm run frontend:build`: Build for production

## 🎨 UI Features

- **Modern Design**: Glass morphism and gradient effects
- **Responsive**: Works on desktop and mobile
- **Animations**: Smooth transitions and hover effects
- **Dark Theme**: Easy on the eyes for long gaming sessions
- **Real-time Updates**: Live game state updates

## 🔒 Security

- **On-chain Logic**: All game mechanics are on-chain
- **No Central Authority**: Decentralized game state
- **Transparent**: All transactions are public
- **Auditable**: Open source code

## 📈 Tokenomics

- **Initial Emission**: 100 $WEED per block
- **Halving Schedule**: Every 7 days (604,800 seconds)
- **Burn Mechanism**: All purchases burn $WEED
- **Supply Control**: Deflationary through burning

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ⚠️ Disclaimer

This is a game simulation and does not involve real drugs or illegal activities. All references to "weed" and "farming" are purely fictional and for entertainment purposes only.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information
4. Join our community Discord

---

**Happy Farming! 🌿**

