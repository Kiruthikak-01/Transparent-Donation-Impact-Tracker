# Transparent Donation & Impact Tracker

A Solidity smart contract–based donation tracking system with a public ledger UI showing fund flow and milestone-based impact tracking, deployed to the Sepolia testnet.

This repository is scaffolded for learning: core contract logic, test assertions, and frontend contract-interaction code are left as clearly marked TODO stubs for you to implement.

## Project structure

```
├── contracts/
│   └── DonationTracker.sol    # Stub contract with NatSpec + TODO stubs
├── test/
│   └── DonationTracker.test.js
├── scripts/
│   └── deploy.js              # Sepolia deployment script
├── frontend/                  # React + Vite + Ethers.js UI
│   └── src/
│       ├── components/
│       │   ├── WalletConnect.jsx
│       │   ├── DonationForm.jsx
│       │   └── PublicLedger.jsx
│       └── utils/ethereum.js
├── hardhat.config.js
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MetaMask](https://metamask.io/) browser extension
- A Sepolia RPC endpoint (e.g. [Infura](https://infura.io/), [Alchemy](https://www.alchemy.com/))
- Sepolia test ETH (see below)

## Setup

### 1. Clone and install dependencies

```bash
# Root (Hardhat)
npm install

# Frontend
cd frontend
npm install
```

### 2. Configure environment variables

**Never commit your `.env` file or private keys to version control.**

Copy the example files and fill in your values:

```bash
# From project root
cp .env.example .env

# From frontend/
cp .env.example .env
```

Root `.env`:

| Variable | Description |
|----------|-------------|
| `SEPOLIA_RPC_URL` | HTTPS RPC URL for Sepolia |
| `PRIVATE_KEY` | Deployer wallet private key (no `0x` prefix) |
| `ETHERSCAN_API_KEY` | Optional — for contract verification |

Frontend `.env`:

| Variable | Description |
|----------|-------------|
| `VITE_CONTRACT_ADDRESS` | Deployed DonationTracker address (after deployment) |
| `VITE_SEPOLIA_CHAIN_ID` | `11155111` (default) |

### 3. Get Sepolia test ETH

Use a public faucet to fund your deployer wallet:

- [https://sepoliafaucet.com/](https://sepoliafaucet.com/)
- [https://www.alchemy.com/faucets/ethereum-sepolia](https://www.alchemy.com/faucets/ethereum-sepolia)
- [https://faucet.quicknode.com/ethereum/sepolia](https://faucet.quicknode.com/ethereum/sepolia)

You need a small amount of Sepolia ETH to pay gas for deployment and transactions.

### 4. Compile and test (locally)

```bash
npm run compile
npm test
```

Tests are skeletons with TODO bodies — they will pass vacuously until you implement both the contract and the assertions.

### 5. Deploy to Sepolia

```bash
npm run deploy:sepolia
```

Copy the logged contract address into `frontend/.env` as `VITE_CONTRACT_ADDRESS`.

### 6. Run the frontend

```bash
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), connect MetaMask, and switch to Sepolia.

## Learning stages (implementation order)

| Stage | Location | What to implement |
|-------|----------|-------------------|
| Donation Flow | `DonationTracker.sol` → `donate()` | Accept ETH, update `donors` / `totalDonated`, emit `DonationReceived` |
| Milestone Creation | `createMilestone()` | Owner-only milestone creation |
| Milestone Completion & Fund Release | `completeMilestoneAndRelease()` | Validate, transfer funds, emit events |
| Read Contract State | View functions | Return milestone and totals data |
| Frontend Donation Flow | `DonationForm.jsx` | Call `donate()` via Ethers.js |
| Frontend Public Ledger | `PublicLedger.jsx` | Query and render `DonationReceived` / `FundsReleased` events |

OpenZeppelin's `Ownable` and `ReentrancyGuard` are referenced in the contract file — decide yourself where (or whether) to use them.

## Deployed contract

> Fill this in after you deploy and verify on Etherscan.

| Field | Value |
|-------|-------|
| **Network** | Sepolia |
| **Contract address** | `0x...` |
| **Etherscan** | [View on Etherscan](https://sepolia.etherscan.io/address/0x...) |

## What this project does and does not guarantee

### What it does provide

- **On-chain fund-flow transparency** — Donations and fund releases are recorded on the Sepolia blockchain as immutable events and state changes. Anyone can verify how much was donated and how much was released via the contract and a block explorer.
- **Milestone-based release structure** — The contract design supports tying fund disbursement to defined milestones, making the release schedule auditable on-chain.

### What it does not guarantee

- **Real-world impact verification** — Completing a milestone on-chain only means the contract owner invoked a release function. It does not prove that real-world work was done, that goods were delivered, or that stated impact goals were achieved.
- **Trustless beneficiary selection** — The release recipient is specified at release time by the owner. Donors must trust the project operator to choose legitimate recipients.
- **Production security** — This is a learning scaffold. It has not been audited and should not be used with real funds on mainnet without a full security review.
- **Legal or regulatory compliance** — This project does not constitute legal, tax, or charitable-registration advice.

**In short:** the ledger shows *what happened on-chain*, not *what happened in the physical world*.

## License

MIT
