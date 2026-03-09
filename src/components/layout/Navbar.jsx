import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import { FaWallet } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";
import { useWallet } from "../../context/WalletContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const { isDark, toggleTheme } = useTheme();

  const {
    isConnected,
    shortAccount,
    connectWallet,
    disconnectWallet,
    isConnecting,
    isMetaMaskInstalled,
  } = useWallet();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Properties", href: "/properties" },
    { name: "About", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Blog", href: "/blog" },
  ];

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 text-sm font-medium rounded-lg ${
      isActive ? "text-primary-600" : "text-soft hover:text-primary-600"
    }`;

  const handleLogoClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <nav
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        background: isDark
          ? "rgba(2, 6, 23, 0.75)"
          : "rgba(255, 255, 255, 0.82)",
        borderColor: "var(--border)",
      }}
    >
      <div className="container">
        <div className="flex items-center justify-between gap-4 min-h-[72px] flex-nowrap">

          {/* Logo */}
          <Link
            to="/"
            onClick={handleLogoClick}
            className="flex items-center gap-2 flex-shrink-0"
          >
            <svg width="30" height="35" fill="none">
              <circle cx="15" cy="20" r="10" stroke="#0682ff" />
              <circle cx="15" cy="20" r="6" stroke="#0682ff" strokeWidth="3" />
            </svg>
            <span className="text-2xl font-bold text-primary-600">
              GoldenCity
            </span>
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-3 lg:gap-6">
            {navigation.map((item) => (
              <NavLink key={item.name} to={item.href} className={navLinkClass}>
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Right controls */}
          <div className="hidden md:flex items-center gap-3">

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="btn-ghost flex items-center px-3"
              aria-label="Toggle theme"
            >
              {isDark ? <FiSun /> : <FiMoon />}
              <span className="ml-2 hidden lg:inline">
                {isDark ? "Light" : "Dark"}
              </span>
            </button>

            {/* Wallet */}
            {isConnected ? (
              <div className="flex items-center gap-2 shrink-0">

                {/* Wallet address only on large screens */}
                <span className="btn-ghost hidden lg:flex items-center px-3">
                  <FaWallet className="mr-2 text-primary-600" />
                  {shortAccount}
                </span>

                {/* Disconnect visible on medium and large */}
                <button
                  onClick={disconnectWallet}
                  className="btn flex items-center px-3"
                >
                  Disconnect
                </button>

              </div>
            ) : (
              <button
                onClick={connectWallet}
                className="btn flex items-center px-3"
                disabled={isConnecting}
                title={
                  !isMetaMaskInstalled ? "Install MetaMask" : "Connect MetaMask"
                }
              >
                <FaWallet className="mr-2" />

                {/* Tablet */}
                <span className="lg:hidden">
                  {isConnecting ? "..." : "Wallet"}
                </span>

                {/* Desktop */}
                <span className="hidden lg:inline">
                  {isConnecting ? "Connecting..." : "Connect Wallet"}
                </span>

              </button>
            )}

          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">

            <button
              onClick={toggleTheme}
              className="btn-ghost px-3"
              aria-label="Toggle theme"
            >
              {isDark ? <FiSun /> : <FiMoon />}
            </button>

            <button
              type="button"
              className="btn-ghost px-3"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>

          </div>

        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4">

            <div className="surface rounded-2xl p-3 space-y-2">

              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `block px-3 py-3 rounded-xl text-sm font-medium ${
                      isActive
                        ? "text-primary-600 surface-muted"
                        : "text-soft hover:text-primary-600"
                    }`
                  }
                  onClick={() => {
                    setIsOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  {item.name}
                </NavLink>
              ))}

              {isConnected ? (
                <>
                  <div className="px-3 py-3 rounded-xl surface-muted text-sm font-medium">
                    Connected: {shortAccount}
                  </div>

                  <button
                    className="btn w-full"
                    onClick={() => {
                      disconnectWallet();
                      setIsOpen(false);
                    }}
                  >
                    Disconnect Wallet
                  </button>
                </>
              ) : (
                <button
                  className="btn w-full"
                  onClick={() => {
                    connectWallet();
                    setIsOpen(false);
                  }}
                  disabled={isConnecting}
                >
                  <FaWallet className="mr-2" />
                  {isConnecting ? "Connecting..." : "Connect Wallet"}
                </button>
              )}

            </div>

          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;