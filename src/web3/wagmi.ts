import { http, createConfig } from 'wagmi'
import { mainnet, sepolia, avalanche, avalancheFuji } from 'wagmi/chains'
import { injected, walletConnect } from '@wagmi/connectors'

export const config = createConfig({
  chains: [mainnet, sepolia, avalanche, avalancheFuji],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
    [avalanche.id]: http(),
    [avalancheFuji.id]: http(),
  },
  connectors: [
    injected(),
    walletConnect({ 
      projectId: (import.meta as any).env.VITE_WALLETCONNECT_PROJECT_ID || 'placeholder' 
    })
  ],
})
