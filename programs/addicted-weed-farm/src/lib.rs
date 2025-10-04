use anchor_lang::prelude::*;
use anchor_spl::token::{self, Token, TokenAccount, Mint, Transfer, Burn};
use anchor_spl::associated_token::AssociatedToken;

declare_id!("FARM1234567890123456789012345678901234567890");

#[program]
pub mod addicted_weed_farm {
    use super::*;

    // Initialize the game state
    pub fn initialize_game(ctx: Context<InitializeGame>) -> Result<()> {
        let game_state = &mut ctx.accounts.game_state;
        game_state.authority = ctx.accounts.authority.key();
        game_state.weed_mint = ctx.accounts.weed_mint.key();
        game_state.total_grow_power = 0;
        game_state.base_emission_rate = 100; // 100 WEED per block initially
        game_state.last_halving = Clock::get()?.unix_timestamp;
        game_state.halving_interval = 604800; // 7 days in seconds
        game_state.bump = ctx.bumps.game_state;
        Ok(())
    }

    // Create a new farm for a player
    pub fn create_farm(ctx: Context<CreateFarm>) -> Result<()> {
        let farm = &mut ctx.accounts.farm;
        farm.owner = ctx.accounts.owner.key();
        farm.grow_power = 0;
        farm.level = 1;
        farm.capacity = 10; // Starting capacity
        farm.last_upgrade = 0;
        farm.bump = ctx.bumps.farm;
        Ok(())
    }

    // Plant a seed to start growing
    pub fn plant_seed(ctx: Context<PlantSeed>, seed_type: u8, rarity: u8) -> Result<()> {
        let farm = &mut ctx.accounts.farm;
        let plant = &mut ctx.accounts.plant;
        
        require!(farm.plants.len() < farm.capacity as usize, ErrorCode::FarmFull);
        
        plant.owner = farm.owner;
        plant.seed_type = seed_type;
        plant.rarity = rarity;
        plant.planted_at = Clock::get()?.unix_timestamp;
        plant.grow_power = calculate_grow_power(seed_type, rarity);
        plant.bump = ctx.bumps.plant;
        
        farm.plants.push(plant.key());
        farm.grow_power += plant.grow_power;
        
        Ok(())
    }

    // Harvest a plant and claim rewards
    pub fn harvest_plant(ctx: Context<HarvestPlant>) -> Result<()> {
        let plant = &mut ctx.accounts.plant;
        let farm = &mut ctx.accounts.farm;
        let game_state = &mut ctx.accounts.game_state;
        
        let current_time = Clock::get()?.unix_timestamp;
        let grow_time = current_time - plant.planted_at;
        
        // Calculate rewards based on grow time and power
        let rewards = calculate_rewards(plant.grow_power, grow_time, game_state);
        
        // Mint WEED tokens to the player
        let seeds = &[&[
            b"weed_mint",
            &[game_state.bump]
        ]];
        let signer = &[&seeds[..]];
        
        let cpi_accounts = token::MintTo {
            mint: ctx.accounts.weed_mint.to_account_info(),
            to: ctx.accounts.player_weed_account.to_account_info(),
            authority: ctx.accounts.game_state.to_account_info(),
        };
        let cpi_program = ctx.accounts.token_program.to_account_info();
        let cpi_ctx = CpiContext::new_with_signer(cpi_program, cpi_accounts, signer);
        
        token::mint_to(cpi_ctx, rewards)?;
        
        // Remove plant from farm
        farm.plants.retain(|&x| x != plant.key());
        farm.grow_power -= plant.grow_power;
        
        Ok(())
    }

    // Buy a mystery seed pack
    pub fn buy_seed_pack(ctx: Context<BuySeedPack>) -> Result<()> {
        let pack = &mut ctx.accounts.seed_pack;
        let farm = &mut ctx.accounts.farm;
        
        // Transfer 300 WEED from player to burn address
        let transfer_ix = Transfer {
            from: ctx.accounts.player_weed_account.to_account_info(),
            to: ctx.accounts.burn_account.to_account_info(),
        };
        let cpi_ctx = CpiContext::new(
            ctx.accounts.token_program.to_account_info(),
            transfer_ix,
        );
        token::transfer(cpi_ctx, 300 * 10_u64.pow(6))?; // 300 WEED with 6 decimals
        
        // Generate random seed
        let seed_data = generate_random_seed(farm.level);
        pack.owner = farm.owner;
        pack.seed_type = seed_data.0;
        pack.rarity = seed_data.1;
        pack.opened = false;
        pack.bump = ctx.bumps.seed_pack;
        
        Ok(())
    }

    // Open a seed pack
    pub fn open_seed_pack(ctx: Context<OpenSeedPack>) -> Result<()> {
        let pack = &mut ctx.accounts.seed_pack;
        require!(!pack.opened, ErrorCode::PackAlreadyOpened);
        
        pack.opened = true;
        Ok(())
    }

    // Upgrade farm
    pub fn upgrade_farm(ctx: Context<UpgradeFarm>) -> Result<()> {
        let farm = &mut ctx.accounts.farm;
        let current_time = Clock::get()?.unix_timestamp;
        
        require!(current_time - farm.last_upgrade >= 86400, ErrorCode::UpgradeCooldown); // 24 hours
        
        // Transfer upgrade cost (scales with level)
        let upgrade_cost = farm.level * 1000 * 10_u64.pow(6); // 1000 WEED per level
        
        let transfer_ix = Transfer {
            from: ctx.accounts.player_weed_account.to_account_info(),
            to: ctx.accounts.burn_account.to_account_info(),
        };
        let cpi_ctx = CpiContext::new(
            ctx.accounts.token_program.to_account_info(),
            transfer_ix,
        );
        token::transfer(cpi_ctx, upgrade_cost)?;
        
        farm.level += 1;
        farm.capacity += 5; // Increase capacity by 5
        farm.last_upgrade = current_time;
        
        Ok(())
    }

    // Claim farming rewards
    pub fn claim_rewards(ctx: Context<ClaimRewards>) -> Result<()> {
        let farm = &mut ctx.accounts.farm;
        let game_state = &mut ctx.accounts.game_state;
        
        let current_time = Clock::get()?.unix_timestamp;
        let time_since_last_claim = current_time - farm.last_claim;
        
        // Calculate rewards based on grow power and time
        let rewards = calculate_farming_rewards(farm.grow_power, time_since_last_claim, game_state);
        
        if rewards > 0 {
            // Mint WEED tokens to the player
            let seeds = &[&[
                b"weed_mint",
                &[game_state.bump]
            ]];
            let signer = &[&seeds[..]];
            
            let cpi_accounts = token::MintTo {
                mint: ctx.accounts.weed_mint.to_account_info(),
                to: ctx.accounts.player_weed_account.to_account_info(),
                authority: ctx.accounts.game_state.to_account_info(),
            };
            let cpi_program = ctx.accounts.token_program.to_account_info();
            let cpi_ctx = CpiContext::new_with_signer(cpi_program, cpi_accounts, signer);
            
            token::mint_to(cpi_ctx, rewards)?;
        }
        
        farm.last_claim = current_time;
        Ok(())
    }
}

// Helper functions
fn calculate_grow_power(seed_type: u8, rarity: u8) -> u64 {
    let base_power = match seed_type {
        0 => 10, // Common
        1 => 25, // Uncommon
        2 => 50, // Rare
        3 => 100, // Epic
        4 => 250, // Legendary
        _ => 10,
    };
    
    let rarity_multiplier = match rarity {
        0 => 1, // Common
        1 => 2, // Uncommon
        2 => 4, // Rare
        3 => 8, // Epic
        4 => 16, // Legendary
        _ => 1,
    };
    
    base_power * rarity_multiplier
}

fn calculate_rewards(grow_power: u64, grow_time: i64, game_state: &GameState) -> u64 {
    let base_rate = get_current_emission_rate(game_state);
    let rewards = (grow_power as u128 * base_rate as u128 * grow_time as u128) / 1000000;
    rewards as u64
}

fn calculate_farming_rewards(grow_power: u64, time_elapsed: i64, game_state: &GameState) -> u64 {
    if game_state.total_grow_power == 0 {
        return 0;
    }
    
    let player_share = (grow_power as u128 * 1000000) / game_state.total_grow_power as u128;
    let base_rate = get_current_emission_rate(game_state);
    let rewards = (player_share * base_rate as u128 * time_elapsed as u128) / 1000000;
    rewards as u64
}

fn get_current_emission_rate(game_state: &GameState) -> u64 {
    let current_time = Clock::get().unwrap().unix_timestamp;
    let halvings = (current_time - game_state.last_halving) / game_state.halving_interval;
    game_state.base_emission_rate / (2_u64.pow(halvings as u32))
}

fn generate_random_seed(farm_level: u8) -> (u8, u8) {
    // Simplified random generation - in production, use proper randomness
    let seed_type = (farm_level % 5) as u8;
    let rarity = if farm_level > 10 { 4 } else if farm_level > 5 { 3 } else { 2 };
    (seed_type, rarity)
}

// Account structures
#[derive(Accounts)]
pub struct InitializeGame<'info> {
    #[account(
        init,
        payer = authority,
        space = 8 + 32 + 32 + 8 + 8 + 8 + 8 + 1,
        seeds = [b"game_state"]
    )]
    pub game_state: Account<'info, GameState>,
    
    #[account(
        init,
        payer = authority,
        mint::decimals = 6,
        mint::authority = game_state,
        seeds = [b"weed_mint"]
    )]
    pub weed_mint: Account<'info, Mint>,
    
    #[account(mut)]
    pub authority: Signer<'info>,
    
    pub system_program: Program<'info, System>,
    pub token_program: Program<'info, Token>,
}

#[derive(Accounts)]
pub struct CreateFarm<'info> {
    #[account(
        init,
        payer = owner,
        space = 8 + 32 + 8 + 8 + 1 + 1 + 8 + 32 + 1,
        seeds = [b"farm", owner.key().as_ref()]
    )]
    pub farm: Account<'info, Farm>,
    
    #[account(mut)]
    pub owner: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct PlantSeed<'info> {
    #[account(
        mut,
        seeds = [b"farm", plant.owner.key().as_ref()]
    )]
    pub farm: Account<'info, Farm>,
    
    #[account(
        init,
        payer = plant.owner,
        space = 8 + 32 + 1 + 1 + 8 + 8 + 1,
        seeds = [b"plant", plant.owner.key().as_ref(), &Clock::get()?.unix_timestamp.to_le_bytes()]
    )]
    pub plant: Account<'info, Plant>,
    
    #[account(mut)]
    pub plant_owner: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct HarvestPlant<'info> {
    #[account(
        mut,
        seeds = [b"farm", farm.owner.key().as_ref()]
    )]
    pub farm: Account<'info, Farm>,
    
    #[account(
        mut,
        close = plant_owner,
        seeds = [b"plant", plant.owner.key().as_ref(), &plant.planted_at.to_le_bytes()]
    )]
    pub plant: Account<'info, Plant>,
    
    #[account(
        mut,
        seeds = [b"game_state"]
    )]
    pub game_state: Account<'info, GameState>,
    
    #[account(mut)]
    pub weed_mint: Account<'info, Mint>,
    
    #[account(mut)]
    pub player_weed_account: Account<'info, TokenAccount>,
    
    #[account(mut)]
    pub plant_owner: Signer<'info>,
    
    pub token_program: Program<'info, Token>,
}

#[derive(Accounts)]
pub struct BuySeedPack<'info> {
    #[account(
        mut,
        seeds = [b"farm", farm.owner.key().as_ref()]
    )]
    pub farm: Account<'info, Farm>,
    
    #[account(
        init,
        payer = farm.owner,
        space = 8 + 32 + 1 + 1 + 1 + 1,
        seeds = [b"seed_pack", farm.owner.key().as_ref(), &Clock::get()?.unix_timestamp.to_le_bytes()]
    )]
    pub seed_pack: Account<'info, SeedPack>,
    
    #[account(mut)]
    pub player_weed_account: Account<'info, TokenAccount>,
    
    #[account(mut)]
    pub burn_account: Account<'info, TokenAccount>,
    
    #[account(mut)]
    pub farm_owner: Signer<'info>,
    
    pub token_program: Program<'info, Token>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct OpenSeedPack<'info> {
    #[account(
        mut,
        seeds = [b"seed_pack", seed_pack.owner.key().as_ref(), &seed_pack.planted_at.to_le_bytes()]
    )]
    pub seed_pack: Account<'info, SeedPack>,
    
    #[account(mut)]
    pub pack_owner: Signer<'info>,
}

#[derive(Accounts)]
pub struct UpgradeFarm<'info> {
    #[account(
        mut,
        seeds = [b"farm", farm.owner.key().as_ref()]
    )]
    pub farm: Account<'info, Farm>,
    
    #[account(mut)]
    pub player_weed_account: Account<'info, TokenAccount>,
    
    #[account(mut)]
    pub burn_account: Account<'info, TokenAccount>,
    
    #[account(mut)]
    pub farm_owner: Signer<'info>,
    
    pub token_program: Program<'info, Token>,
}

#[derive(Accounts)]
pub struct ClaimRewards<'info> {
    #[account(
        mut,
        seeds = [b"farm", farm.owner.key().as_ref()]
    )]
    pub farm: Account<'info, Farm>,
    
    #[account(
        mut,
        seeds = [b"game_state"]
    )]
    pub game_state: Account<'info, GameState>,
    
    #[account(mut)]
    pub weed_mint: Account<'info, Mint>,
    
    #[account(mut)]
    pub player_weed_account: Account<'info, TokenAccount>,
    
    #[account(mut)]
    pub farm_owner: Signer<'info>,
    
    pub token_program: Program<'info, Token>,
}

// Data structures
#[account]
pub struct GameState {
    pub authority: Pubkey,
    pub weed_mint: Pubkey,
    pub total_grow_power: u64,
    pub base_emission_rate: u64,
    pub last_halving: i64,
    pub halving_interval: i64,
    pub bump: u8,
}

#[account]
pub struct Farm {
    pub owner: Pubkey,
    pub grow_power: u64,
    pub level: u8,
    pub capacity: u8,
    pub last_upgrade: i64,
    pub last_claim: i64,
    pub plants: Vec<Pubkey>,
    pub bump: u8,
}

#[account]
pub struct Plant {
    pub owner: Pubkey,
    pub seed_type: u8,
    pub rarity: u8,
    pub planted_at: i64,
    pub grow_power: u64,
    pub bump: u8,
}

#[account]
pub struct SeedPack {
    pub owner: Pubkey,
    pub seed_type: u8,
    pub rarity: u8,
    pub opened: bool,
    pub planted_at: i64,
    pub bump: u8,
}

// Error codes
#[error_code]
pub enum ErrorCode {
    #[msg("Farm is at maximum capacity")]
    FarmFull,
    #[msg("Seed pack already opened")]
    PackAlreadyOpened,
    #[msg("Upgrade is on cooldown")]
    UpgradeCooldown,
}
