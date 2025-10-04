#!/bin/bash

# Deploy script for Addicted Weed Farm
echo "🌿 Deploying Addicted Weed Farm to Solana Devnet..."

# Check if Anchor is installed
if ! command -v anchor &> /dev/null; then
    echo "❌ Anchor CLI not found. Please install Anchor first."
    echo "Visit: https://www.anchor-lang.com/docs/installation"
    exit 1
fi

# Check if Solana CLI is installed
if ! command -v solana &> /dev/null; then
    echo "❌ Solana CLI not found. Please install Solana CLI first."
    echo "Visit: https://docs.solana.com/cli/install-solana-cli-tools"
    exit 1
fi

# Set to devnet
echo "🔧 Setting cluster to devnet..."
solana config set --url devnet

# Check wallet
echo "💰 Checking wallet..."
if ! solana balance &> /dev/null; then
    echo "❌ No wallet found or insufficient balance."
    echo "Please create a wallet and fund it with SOL:"
    echo "solana-keygen new --outfile ~/.config/solana/id.json"
    echo "solana airdrop 2"
    exit 1
fi

# Build the program
echo "🔨 Building Anchor program..."
anchor build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

# Deploy the program
echo "🚀 Deploying program to devnet..."
anchor deploy

if [ $? -ne 0 ]; then
    echo "❌ Deployment failed!"
    exit 1
fi

# Get the program ID
PROGRAM_ID=$(solana address -k target/deploy/addicted_weed_farm-keypair.json)
echo "✅ Program deployed successfully!"
echo "📍 Program ID: $PROGRAM_ID"

# Update the program ID in the frontend
echo "🔧 Updating program ID in frontend..."
sed -i "s/FARM1234567890123456789012345678901234567890/$PROGRAM_ID/g" frontend/src/context/GameContext.tsx

echo "🎉 Deployment complete!"
echo ""
echo "Next steps:"
echo "1. Start the frontend: npm run frontend:dev"
echo "2. Open http://localhost:3000"
echo "3. Connect your wallet and start farming!"
echo ""
echo "Program ID: $PROGRAM_ID"
