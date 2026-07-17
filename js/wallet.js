// Connexion wallet réelle via MetaMask (ou tout wallet EVM injecté)
// Arc Testnet est déjà live (Chain ID 5042002) — on connecte dessus directement.

const ARC_TESTNET = {
  chainId: '0x4CEF52', // 5042002 en hexadécimal
  chainName: 'Arc Testnet',
  nativeCurrency: { name: 'USDC', symbol: 'USDC', decimals: 18 },
  rpcUrls: ['https://rpc.testnet.arc.network'],
  blockExplorerUrls: ['https://testnet.arcscan.app']
};

let walletState = {
  connected: false,
  address: null
};

function shortenAddress(addr) {
  return addr.slice(0, 6) + '...' + addr.slice(-4);
}

async function switchToArcTestnet() {
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: ARC_TESTNET.chainId }]
    });
  } catch (switchError) {
    // Réseau pas encore ajouté dans le wallet -> on l'ajoute
    if (switchError.code === 4902) {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [ARC_TESTNET]
      });
    } else {
      throw switchError;
    }
  }
}

async function connectWallet() {
  if (typeof window.ethereum === 'undefined') {
    alert('No wallet detected. Install MetaMask (metamask.io) to connect.');
    return null;
  }

  try {
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    await switchToArcTestnet();

    walletState.connected = true;
    walletState.address = accounts[0];
    return walletState;
  } catch (err) {
    console.error('Connexion refusée ou échouée :', err);
    return null;
  }
}

function updateWalletButton(button) {
  if (!button) return;
  if (walletState.connected) {
    button.textContent = shortenAddress(walletState.address);
    button.classList.add('btn-primary');
    button.classList.remove('btn-outline');
  } else {
    button.textContent = 'Connect Wallet';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const walletButtons = [
    document.getElementById('navWalletBtn'),
    document.getElementById('mintWalletBtn')
  ].filter(Boolean);

  walletButtons.forEach(btn => {
    btn.addEventListener('click', async () => {
      if (walletState.connected) return;
      btn.textContent = 'Connexion...';
      const result = await connectWallet();
      if (!result) {
        walletButtons.forEach(updateWalletButton);
        return;
      }
      walletButtons.forEach(updateWalletButton);
    });
  });

  // Réagit si l'utilisateur change de compte ou de réseau dans son wallet
  if (typeof window.ethereum !== 'undefined') {
    window.ethereum.on('accountsChanged', (accounts) => {
      if (accounts.length === 0) {
        walletState.connected = false;
        walletState.address = null;
      } else {
        walletState.address = accounts[0];
      }
      walletButtons.forEach(updateWalletButton);
    });
  }
});