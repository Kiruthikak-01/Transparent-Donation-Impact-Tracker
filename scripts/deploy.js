const hre = require("hardhat");

async function main() {
  const { SEPOLIA_RPC_URL, PRIVATE_KEY } = process.env;

  if (!SEPOLIA_RPC_URL) {
    throw new Error("SEPOLIA_RPC_URL is not set in environment variables");
  }

  if (!PRIVATE_KEY) {
    throw new Error("PRIVATE_KEY is not set in environment variables");
  }

  console.log("Deploying DonationTracker to Sepolia...");

  const DonationTracker = await hre.ethers.getContractFactory("DonationTracker");
  const donationTracker = await DonationTracker.deploy();

  await donationTracker.waitForDeployment();
  const contractAddress = await donationTracker.getAddress();

  console.log("DonationTracker deployed to:", contractAddress);
  console.log(
    "Update README.md with this address and your Etherscan verification link."
  );

  // TODO (optional): Verify contract on Etherscan after deployment.
  // await hre.run("verify:verify", {
  //   address: contractAddress,
  //   constructorArguments: [],
  // });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
