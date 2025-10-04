# Installation Guide for Addicted Weed Farm

## Prerequisites Installation for Windows

### 1. Install Rust
1. Go to https://rustup.rs/
2. Download and run the installer
3. Follow the installation wizard
4. Restart your terminal/PowerShell
5. Verify installation: `rustc --version`

### 2. Install Solana CLI
Run this command in PowerShell:
```powershell
cmd /c "curl https://release.solana.com/stable/solana-install-init-x86_64-pc-windows-msvc.exe --output C:\solana-install-init.exe --silent --show-error"
C:\solana-install-init.exe stable
```

Or manually:
1. Go to https://github.com/solana-labs/solana/releases
2. Download the latest Windows release
3. Extract and add to PATH

### 3. Install Anchor Framework
```powershell
cargo install --git https://github.com/coral-xyz/anchor avm --locked --force
avm install latest
avm use latest
```

### 4. Verify Installation
```powershell
rustc --version
solana --version
anchor --version
```

## Quick Setup Commands

After installing the prerequisites, run these commands:

```powershell
# Set Solana to devnet
solana config set --url devnet

# Create a new wallet (if you don't have one)
solana-keygen new --outfile %USERPROFILE%\.config\solana\id.json

# Fund your wallet with devnet SOL
solana airdrop 2

# Check your balance
solana balance
```

## Alternative: Use WSL (Windows Subsystem for Linux)

If you prefer Linux commands, you can use WSL:

1. Install WSL: `wsl --install`
2. Open WSL terminal
3. Follow the Linux installation commands:

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source ~/.cargo/env

# Install Solana CLI
sh -c "$(curl -sSfL https://release.solana.com/stable/install)"
export PATH="$HOME/.local/share/solana/install/active_release/bin:$PATH"

# Install Anchor
cargo install --git https://github.com/coral-xyz/anchor avm --locked --force
avm install latest
avm use latest
```

## Troubleshooting

### If Solana CLI installation fails:
1. Make sure you have Visual Studio Build Tools installed
2. Try running PowerShell as Administrator
3. Check your PATH environment variable

### If Anchor installation fails:
1. Make sure Rust is properly installed
2. Try updating Rust: `rustup update`
3. Check your internet connection

### If you get permission errors:
1. Run PowerShell as Administrator
2. Set execution policy: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`

