import { useEffect, useState } from "react";
import {
  CONTRACT_ADDRESS,
  isCorrectNetwork,
} from "../utils/ethereum";

/**
 * Stub public ledger — displays historical DonationReceived and FundsReleased events.
 *
 * TODO (Stage: Frontend Public Ledger):
 *   1. Instantiate a read-only Contract with provider, CONTRACT_ADDRESS, ABI.
 *   2. Query past events:
 *        - contract.queryFilter(contract.filters.DonationReceived(), fromBlock, toBlock)
 *        - contract.queryFilter(contract.filters.FundsReleased(), fromBlock, toBlock)
 *   3. Merge and sort events by block number / transaction index for chronological display.
 *   4. Render each entry with donor/recipient, amount (format with formatEther), and tx hash link.
 *   5. Optionally subscribe to new events with contract.on(...) for live updates.
 *   6. Handle loading, empty state, and errors gracefully.
 */
function PublicLedger({ provider, chainId }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
  }, [provider, chainId]);

  const fetchEvents = async () => {
    if (!provider || !isCorrectNetwork(chainId)) return;

    if (!CONTRACT_ADDRESS) {
      setError("Set VITE_CONTRACT_ADDRESS in frontend/.env after deployment.");
      return;
    }

    setLoading(true);
    setError(null);

    // TODO: Implement event fetching and setEvents([...])
    setLoading(false);
  };

  return (
    <div className="public-ledger">
      <div className="ledger-header">
        <h2>Public Ledger</h2>
        <button
          type="button"
          onClick={fetchEvents}
          disabled={!provider || loading}
        >
          {loading ? "Loading…" : "Refresh"}
        </button>
      </div>

      <p className="hint">
        Historical fund-flow events (DonationReceived, FundsReleased) will appear
        here once you implement event queries.
      </p>

      {error && <p className="error">{error}</p>}

      {events.length === 0 && !loading && !error && (
        <p className="empty">No events loaded yet.</p>
      )}

      <ul className="event-list">
        {events.map((entry, index) => (
          <li key={index} className="event-item">
            {/* TODO: Render event type, amounts, addresses, and Etherscan link */}
            <pre>{JSON.stringify(entry, null, 2)}</pre>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PublicLedger;
