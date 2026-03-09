import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";
import { ethers } from "ethers";

const WalletContext = createContext(null);

function shortenAddress(address = "") {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function WalletProvider({ children }) {
  const [account, setAccount] = useState("");
  const [chainId, setChainId] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState("");

  const isMetaMaskInstalled =
    typeof window !== "undefined" && typeof window.ethereum !== "undefined";

  const connectWallet = useCallback(async () => {
    setError("");
    localStorage.removeItem("walletDisconnected");

    if (!isMetaMaskInstalled) {
      window.open("https://metamask.io/download/", "_blank");
      setError("MetaMask is not installed. Please install it first.");
      return;
    }

    try {
      setIsConnecting(true);

      const provider = new ethers.providers.Web3Provider(window.ethereum);

      const accounts = await provider.send("eth_requestAccounts", []);

      const network = await provider.getNetwork();

      setAccount(accounts[0] || "");
      setChainId(network.chainId?.toString() || "");
    } catch (err) {
      // User rejected MetaMask request (not a real error)
      if (err?.code === 4001) {
        return;
      }

      setError(err?.message || "Failed to connect wallet.");
    } finally {
      setIsConnecting(false);
    }
  }, [isMetaMaskInstalled]);

  const disconnectWallet = useCallback(() => {
    setAccount("");
    setChainId("");
    setError("");

    localStorage.setItem("walletDisconnected", "true");
  }, []);

  useEffect(() => {
    if (!isMetaMaskInstalled) return;

    const handleAccountsChanged = (accounts) => {
      setAccount(accounts[0] || "");
      if (accounts.length === 0) {
        setChainId("");
      }
    };

    const handleChainChanged = () => {
      window.location.reload();
    };

    const disconnected = localStorage.getItem("walletDisconnected");

    if (!disconnected) {
      window.ethereum
        .request({ method: "eth_accounts" })
        .then((accounts) => {
          if (accounts?.length) {
            setAccount(accounts[0]);
          }
        })
        .catch(() => {});
    }

    window.ethereum
      .request({ method: "eth_chainId" })
      .then((id) => {
        if (id) setChainId(parseInt(id, 16).toString());
      })
      .catch(() => {});

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      if (window.ethereum?.removeListener) {
        window.ethereum.removeListener(
          "accountsChanged",
          handleAccountsChanged,
        );
        window.ethereum.removeListener("chainChanged", handleChainChanged);
      }
    };
  }, [isMetaMaskInstalled]);

  const value = useMemo(
    () => ({
      account,
      shortAccount: account ? shortenAddress(account) : "",
      chainId,
      isConnecting,
      error,
      isConnected: Boolean(account),
      isMetaMaskInstalled,
      connectWallet,
      disconnectWallet,
    }),
    [
      account,
      chainId,
      isConnecting,
      error,
      isMetaMaskInstalled,
      connectWallet,
      disconnectWallet,
    ],
  );

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);

  if (!context) {
    throw new Error("useWallet must be used inside WalletProvider");
  }

  return context;
}
