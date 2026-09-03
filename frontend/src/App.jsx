import { useState } from "react";
import WalletConnect from "./components/WalletConnect";
import DonationForm from "./components/DonationForm";
import PublicLedger from "./components/PublicLedger";
import "./App.css";

function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [account, setAccount] = useState(null);
  const [chainId, setChainId] = useState(null);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Transparent Donation &amp; Impact Tracker</h1>
        <p className="subtitle">
          On-chain fund flow with milestone-based impact tracking
        </p>
        <WalletConnect
          provider={provider}
          setProvider={setProvider}
          signer={signer}
          setSigner={setSigner}
          account={account}
          setAccount={setAccount}
          chainId={chainId}
          setChainId={setChainId}
        />
      </header>

      <main className="app-main">
        <section className="panel">
          <DonationForm signer={signer} account={account} chainId={chainId} />
        </section>
        <section className="panel">
          <PublicLedger provider={provider} chainId={chainId} />
        </section>
      </main>
    </div>
  );
}

export default App;
