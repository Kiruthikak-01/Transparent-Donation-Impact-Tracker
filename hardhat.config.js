require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const { SEPOLIA_RPC_URL, PRIVATE_KEY } = process.env;

/** Only use PRIVATE_KEY when it looks like a valid 32-byte hex key. */
function getSepoliaAccounts() {
  if (!PRIVATE_KEY) return [];
  const normalized = PRIVATE_KEY.startsWith("0x")
    ? PRIVATE_KEY.slice(2)
    : PRIVATE_KEY;
  return /^[0-9a-fA-F]{64}$/.test(normalized) ? [normalized] : [];
}

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    hardhat: {},
    sepolia: {
      url: SEPOLIA_RPC_URL || "",
      accounts: getSepoliaAccounts(),
    },
  },
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY || "",
  },
};
