import { useState } from "react";
import {
  CONTRACT_ADDRESS,
  isCorrectNetwork,
} from "../utils/ethereum";

/**
 * Stub donation form — calls the contract's donate() function.
 *
 * TODO (Stage: Frontend Donation Flow):
 *   1. Validate amount input and wallet connection.
 *   2. Instantiate Contract with signer, CONTRACT_ADDRESS, and DONATION_TRACKER_ABI.
 *   3. Call contract.donate({ value: parseEther(amount) }).
 *   4. Await the transaction receipt and show success/error feedback.
 *   5. Optionally refresh totals or trigger a ledger reload after confirmation.
 */
function DonationForm({ signer, account, chainId }) {
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState(null);

  const handleDonate = async (event) => {
    event.preventDefault();
    setStatus(null);

    if (!signer || !account) {
      setStatus({ type: "error", message: "Connect your wallet first." });
      return;
    }

    if (!isCorrectNetwork(chainId)) {
      setStatus({ type: "error", message: "Switch to Sepolia to donate." });
      return;
    }

    if (!CONTRACT_ADDRESS) {
      setStatus({
        type: "error",
        message: "Set VITE_CONTRACT_ADDRESS in frontend/.env after deployment.",
      });
      return;
    }

    // TODO: Implement donation transaction
  };

  return (
    <div className="donation-form">
      <h2>Donate</h2>
      <p className="hint">
        Send ETH to the DonationTracker contract. Implementation left as a TODO
        for you to complete.
      </p>

      <form onSubmit={handleDonate}>
        <label htmlFor="amount">Amount (ETH)</label>
        <input
          id="amount"
          type="text"
          placeholder="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          disabled={!account}
        />
        <button type="submit" disabled={!account || !amount}>
          Donate
        </button>
      </form>

      {status && (
        <p className={status.type === "error" ? "error" : "success"}>
          {status.message}
        </p>
      )}
    </div>
  );
}

export default DonationForm;
