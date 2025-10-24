const { getClient } = require('@aries-markets/api');

const WALLET_ADDRESS = process.argv[2];
const API_URL = 'https://api-v2.ariesmarkets.xyz';

if (!WALLET_ADDRESS || process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log('\nAries Markets Query Tool');
  console.log('========================\n');
  console.log('Query Aries Markets holdings, deposits, and loans on Aptos blockchain\n');
  console.log('Usage:');
  console.log('  npm start <wallet_address>');
  console.log('  node index.js <wallet_address>\n');
  console.log('Arguments:');
  console.log('  wallet_address    Aptos wallet address (66 characters starting with 0x)\n');
  process.exit(WALLET_ADDRESS ? 0 : 1);
}

async function main() {
  try {
    console.log('Querying Aries Markets API...\n');
    console.log(`Wallet: ${WALLET_ADDRESS}\n`);
    
    const client = getClient(API_URL);
    
    // Query profile
    const profile = await client.profile.find.query({ owner: WALLET_ADDRESS });
    
    console.log('═══════════════════════════════════════════════════════');
    console.log('ARIES MARKETS HOLDINGS SUMMARY');
    console.log('═══════════════════════════════════════════════════════\n');
    
    console.log(`Total Equity: $${profile.total_equity.toLocaleString()}`);
    console.log(`\nNumber of Profiles: ${Object.keys(profile.profiles).length}\n`);
    
    // Iterate through each profile
    for (const [profileKey, profileData] of Object.entries(profile.profiles)) {
      console.log('───────────────────────────────────────────────────────');
      console.log(`Profile: ${profileData.profileName || profileKey}`);
      console.log(`Address: ${profileData.profileAddress}`);
      console.log('───────────────────────────────────────────────────────\n');
      
      console.log(`  Equity: $${profileData.equity.toLocaleString()}`);
      console.log(`  Collateral Value: $${profileData.collateralValue.toLocaleString()}`);
      console.log(`  Loan Value: $${profileData.loanValue.toLocaleString()}`);
      console.log(`  Risk Factor: ${profileData.riskFactor.toFixed(4)}\n`);
      
      // Display deposits
      const deposits = Object.entries(profileData.deposits);
      if (deposits.length > 0) {
        console.log('  DEPOSITS (Collateral):');
        console.log('  ────────────────────────────\n');
        
        for (const [coinAddress, depositData] of deposits) {
          const coinName = coinAddress.split('::').pop();
          console.log(`    ${coinName}`);
          console.log(`       Coin Address: ${coinAddress}`);
          console.log(`       Amount: ${depositData.collateral_coins.toLocaleString()} coins`);
          console.log(`       LP Tokens: ${depositData.collateral_amount.toLocaleString()}`);
          console.log(`       Value: $${depositData.collateral_value.toLocaleString()}`);
          console.log('');
        }
      } else {
        console.log('  No deposits found\n');
      }
      
      // Display loans
      const borrows = Object.entries(profileData.borrows);
      if (borrows.length > 0) {
        console.log('  LOANS (Borrowed):');
        console.log('  ───────────────────────\n');
        
        for (const [coinAddress, borrowData] of borrows) {
          const coinName = coinAddress.split('::').pop();
          console.log(`    ${coinName}`);
          console.log(`       Coin Address: ${coinAddress}`);
          console.log(`       Amount: ${borrowData.borrowed_coins.toLocaleString()} coins`);
          console.log(`       Share: ${borrowData.borrowed_share.toLocaleString()}`);
          console.log(`       Value: $${borrowData.borrowed_value.toLocaleString()}`);
          console.log('');
        }
      } else {
        console.log('  No loans found\n');
      }
      
      // Display farming positions
      if (profileData.depositFarms && profileData.depositFarms.length > 0) {
        console.log('  DEPOSIT FARMING:');
        console.log('  ──────────────────────\n');
        
        for (const farm of profileData.depositFarms) {
          const reserveName = farm.reserve_coin_address.split('::').pop();
          const rewardName = farm.reward_coin_address.split('::').pop();
          console.log(`    ${reserveName}`);
          console.log(`       Reserve: ${farm.reserve_coin_address}`);
          console.log(`       Staked Share: ${farm.share.toLocaleString()}`);
          console.log(`       Reward Token: ${rewardName}`);
          console.log(`       Unclaimed: ${farm.reward.unclaimed_amount.toLocaleString()}`);
          console.log('');
        }
      }
      
      if (profileData.borrowFarms && profileData.borrowFarms.length > 0) {
        console.log('  BORROW FARMING:');
        console.log('  ─────────────────────\n');
        
        for (const farm of profileData.borrowFarms) {
          const reserveName = farm.reserve_coin_address.split('::').pop();
          const rewardName = farm.reward_coin_address.split('::').pop();
          console.log(`    ${reserveName}`);
          console.log(`       Reserve: ${farm.reserve_coin_address}`);
          console.log(`       Staked Share: ${farm.share.toLocaleString()}`);
          console.log(`       Reward Token: ${rewardName}`);
          console.log(`       Unclaimed: ${farm.reward.unclaimed_amount.toLocaleString()}`);
          console.log('');
        }
      }
    }
    
    console.log('═══════════════════════════════════════════════════════\n');
    
  } catch (error) {
    console.error('Error:', error.message);
    if (error.message.includes('404') || error.message.includes('Not Found')) {
      console.error('\nThis address may not have an Aries Markets profile,');
      console.error('or the API endpoint may have changed.\n');
    }
    console.error('\nFull error:', error);
  }
}

main();
