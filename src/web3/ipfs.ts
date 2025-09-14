// Simple IPFS helper stub. Replace with a real client later.
// Optionally use an env token: VITE_IPFS_TOKEN (e.g., web3.storage, pinata)

function pseudoCid(input: string): string {
  // Not a real CID: base64url of a hash slice
  const enc = new TextEncoder().encode(input)
  let sum = 0
  for (let i = 0; i < enc.length; i++) sum = (sum + enc[i]) % 65536
  const b64 = btoa(String.fromCharCode(sum >> 8, sum & 0xff)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
  return `ipfs://mock-${b64}`
}

export async function uploadJson(data: unknown): Promise<string> {
  const token = (import.meta as any).env.VITE_IPFS_TOKEN as string | undefined
  // In the future: if token exists, POST to a pinning service and return the real CID.
  // For now, return a deterministic pseudo-CID so flows can proceed offline.
  const payload = JSON.stringify(data)
  // Simulate latency
  await new Promise((r) => setTimeout(r, 150))
  return pseudoCid(payload)
}
