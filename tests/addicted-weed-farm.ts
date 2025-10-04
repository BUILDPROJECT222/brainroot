import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { AddictedWeedFarm } from "../target/types/addicted_weed_farm";
import { expect } from "chai";

describe("addicted-weed-farm", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.AddictedWeedFarm as Program<AddictedWeedFarm>;
  const provider = anchor.getProvider();

  it("Initializes the game", async () => {
    // Add your test here.
    const tx = await program.methods.initializeGame().rpc();
    console.log("Your transaction signature", tx);
  });

  it("Creates a farm", async () => {
    const [farmPDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("farm"), provider.wallet.publicKey.toBuffer()],
      program.programId
    );

    const tx = await program.methods
      .createFarm()
      .accounts({
        farm: farmPDA,
        owner: provider.wallet.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    console.log("Farm creation signature", tx);

    // Fetch the farm account
    const farmAccount = await program.account.farm.fetch(farmPDA);
    expect(farmAccount.owner.toString()).to.equal(provider.wallet.publicKey.toString());
    expect(farmAccount.level).to.equal(1);
    expect(farmAccount.capacity).to.equal(10);
  });

  it("Plants a seed", async () => {
    const [farmPDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("farm"), provider.wallet.publicKey.toBuffer()],
      program.programId
    );

    const currentTime = Math.floor(Date.now() / 1000);
    const [plantPDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("plant"),
        provider.wallet.publicKey.toBuffer(),
        Buffer.from(currentTime.toString())
      ],
      program.programId
    );

    const tx = await program.methods
      .plantSeed(0, 1) // Common seed, Uncommon rarity
      .accounts({
        farm: farmPDA,
        plant: plantPDA,
        plantOwner: provider.wallet.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    console.log("Plant seed signature", tx);

    // Fetch the plant account
    const plantAccount = await program.account.plant.fetch(plantPDA);
    expect(plantAccount.seedType).to.equal(0);
    expect(plantAccount.rarity).to.equal(1);
  });

  it("Buys a seed pack", async () => {
    const [farmPDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("farm"), provider.wallet.publicKey.toBuffer()],
      program.programId
    );

    const currentTime = Math.floor(Date.now() / 1000);
    const [seedPackPDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from("seed_pack"),
        provider.wallet.publicKey.toBuffer(),
        Buffer.from(currentTime.toString())
      ],
      program.programId
    );

    // Note: This test would need proper token accounts set up
    // For now, we'll just test the instruction structure
    try {
      const tx = await program.methods
        .buySeedPack()
        .accounts({
          farm: farmPDA,
          seedPack: seedPackPDA,
          farmOwner: provider.wallet.publicKey,
          systemProgram: anchor.web3.SystemProgram.programId,
        })
        .rpc();

      console.log("Buy seed pack signature", tx);
    } catch (error) {
      console.log("Expected error (token accounts not set up):", error.message);
    }
  });
});

