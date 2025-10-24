# Aries Markets Query Tool

Query Aries Markets holdings, deposits, and loans on Aptos blockchain.

## Installation

```bash
npm install
```

## Usage

```bash
npm start <wallet_address>
```

The wallet address must be a valid Aptos address (66 characters starting with 0x).

### Help

```bash
npm start --help
```

## What It Retrieves

- Total equity across all profiles
- Deposited assets (collateral positions)
- Borrowed assets (loan positions)
- Farming positions (deposit and borrow farms)
- Risk metrics and account health

## Output Format

The tool displays structured information about the wallet's Aries Markets positions:

```
Querying Aries Markets API...

Wallet: <address>

═══════════════════════════════════════════════════════
ARIES MARKETS HOLDINGS SUMMARY
═══════════════════════════════════════════════════════

Total Equity: <value>
Number of Profiles: <count>

───────────────────────────────────────────────────────
Profile: <profile_name>
Address: <profile_address>
───────────────────────────────────────────────────────

  Equity: <value>
  Collateral Value: <value>
  Loan Value: <value>
  Risk Factor: <factor>

  DEPOSITS (Collateral):
  ────────────────────────────

    <CoinName>
       Coin Address: <address>
       Amount: <amount> coins
       LP Tokens: <tokens>
       Value: <value>

  LOANS (Borrowed):
  ───────────────────────

    <CoinName>
       Coin Address: <address>
       Amount: <amount> coins
       Share: <share>
       Value: <value>

═══════════════════════════════════════════════════════
```

## Requirements

- Node.js 14 or higher
- npm

## How It Works

1. Connects to Aries Markets API at `api-v2.ariesmarkets.xyz`
2. Queries user profile by wallet address
3. Retrieves all deposits, loans, and farming positions
4. Displays formatted account information

## API

Uses the official `@aries-markets/api` package to interact with the Aries Markets indexer.

## Notes

- Queries Aptos mainnet by default
- All monetary amounts are displayed with USD values
- Risk factor of 0 indicates no leverage (safest position)
- LP tokens represent liquidity provider tokens in the protocol

## Troubleshooting

### Error: "This address may not have an Aries Markets profile"

The wallet address has not registered with Aries Markets or has no active positions.

### Network Errors

Verify the Aries Markets API is accessible:

```bash
curl https://api-v2.ariesmarkets.xyz
```

Check your network connection and firewall settings.

## License

MIT
