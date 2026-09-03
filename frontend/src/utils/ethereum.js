import { BrowserProvider } from "ethers";

/** Expected Sepolia chain ID — override via VITE_SEPOLIA_CHAIN_ID in .env */
export const SEPOLIA_CHAIN_ID = Number(
  import.meta.env.VITE_SEPOLIA_CHAIN_ID || "11155111"
);

/** Deployed DonationTracker address — set in frontend/.env after deployment */
export const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || "";

/**
 * Minimal ABI for frontend stubs.
 * TODO: Replace or extend with the full ABI from `artifacts/contracts/DonationTracker.sol/DonationTracker.json`
 * after compiling the contract.
 */
export const DONATION_TRACKER_ABI = [
  "function donate() payable",
  "function totalDonated() view returns (uint256)",
  "function totalReleased() view returns (uint256)",
  "function getTotals() view returns (uint256 donated, uint256 released)",
  "event DonationReceived(address indexed donor, uint256 amount)",
  "event MilestoneCompleted(uint256 indexed milestoneId, string description)",
  "event FundsReleased(uint256 indexed milestoneId, uint256 amount, address indexed recipient)",
];

/**
 * Connect to MetaMask and return a BrowserProvider + signer.
 */
export async function connectWallet() {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed");
  }

  const browserProvider = new BrowserProvider(window.ethereum);
  await browserProvider.send("eth_requestAccounts", []);
  const walletSigner = await browserProvider.getSigner();
  const network = await browserProvider.getNetwork();

  return {
    provider: browserProvider,
    signer: walletSigner,
    account: await walletSigner.getAddress(),
    chainId: Number(network.chainId),
  };
}

/**
 * Returns true when the connected wallet is on Sepolia.
 */
export function isCorrectNetwork(chainId) {
  return chainId === SEPOLIA_CHAIN_ID;
}

/**
 * Prompt the user to switch MetaMask to Sepolia.
 */
export async function switchToSepolia() {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed");
  }

  const sepoliaHex = `0x${SEPOLIA_CHAIN_ID.toString(16)}`;

  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: sepoliaHex }],
    });
  } catch (error) {
    // Chain not added — attempt to add Sepolia
    if (error.code === 4902) {
      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: sepoliaHex,
            chainName: "Sepolia",
            nativeCurrency: { name: "Sepolia ETH", symbol: "ETH", decimals: 18 },
            rpcUrls: ["https://rpc.sepolia.org"],
            blockExplorerUrls: ["https://sepolia.etherscan.io"],
          },
        ],
      });
    } else {
      throw error;
    }
  }
}
