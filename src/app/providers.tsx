'use client'

import { ReactNode, useEffect, useState } from 'react'
import { TonConnectUIProvider } from '@tonconnect/ui-react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

export function Providers({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TonConnectUIProvider
        manifestUrl="/tonconnect-manifest.json"
      >
        {children}
      </TonConnectUIProvider>
    </QueryClientProvider>
  )
}
