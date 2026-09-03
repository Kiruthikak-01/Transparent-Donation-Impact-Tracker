import { useState } from "react";
import {
  connectWallet,
  isCorrectNetwork,
  switchToSepolia,
} from "../utils/ethereum";

/**
 * Wallet connection component with MetaMask support and network-mismatch handling.
 */
function WalletConnect({
  provider,
  setProvider,
  signer,
  setSigner,
  account,
  setAccount,
  chainId,
  setChainId,
}) {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    setError(null);
    setLoading(true);
    try {
      const result = await connectWallet();
      setProvider(result.provider);
      setSigner(result.signer);
      setAccount(result.account);
      setChainId(result.chainId);
    } catch (err) {
      setError(err.message || "Failed to connect wallet");
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchNetwork = async () => {
    setError(null);
    setLoading(true);
    try {
      await switchToSepolia();
      if (provider) {
        const network = await provider.getNetwork();
        setChainId(Number(network.chainId));
      }
    } catch (err) {
      setError(err.message || "Failed to switch network");
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = () => {
    setProvider(null);
    setSigner(null);
    setAccount(null);
    setChainId(null);
    setError(null);
  };

  const wrongNetwork = account && chainId && !isCorrectNetwork(chainId);

  return (
    <div className="wallet-connect">
      {!account ? (
        <button type="button" onClick={handleConnect} disabled={loading}>
          {loading ? "Connecting…" : "Connect MetaMask"}
        </button>
      ) : (
        <div className="wallet-info">
          <span className="wallet-address">
            {account.slice(0, 6)}…{account.slice(-4)}
          </span>
          {wrongNetwork && (
            <div className="network-warning">
              <p>Wrong network — please switch to Sepolia.</p>
              <button type="button" onClick={handleSwitchNetwork} disabled={loading}>
                Switch to Sepolia
              </button>
            </div>
          )}
          <button type="button" className="btn-secondary" onClick={handleDisconnect}>
            Disconnect
          </button>
        </div>
      )}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default WalletConnect;
