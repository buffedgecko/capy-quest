'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useTonConnectUI, useTonWallet, useTonAddress } from '@tonconnect/ui-react'
import { useGameStore, CLASS_DATA } from '@/store/gameStore'
import { Providers } from '@/app/providers'

function WalletContent() {
  const router = useRouter()
  const { character, tonBalance, transactions, claimRewards, addTransaction } = useGameStore()
  const [tonConnectUI] = useTonConnectUI()
  const wallet = useTonWallet()
  const address = useTonAddress()
  const [showClaimSuccess, setShowClaimSuccess] = useState(false)

  useEffect(() => {
    if (!character) {
      router.push('/')
    }
  }, [character, router])

  if (!character) return null

  const classData = CLASS_DATA[character.class]

  const handleClaimRewards = () => {
    const rewards = claimRewards()
    if (rewards > 0) {
      setShowClaimSuccess(true)
      setTimeout(() => setShowClaimSuccess(false), 3000)
    }
  }

  const handleDeposit = async () => {
    if (!wallet) {
      tonConnectUI.openModal()
      return
    }
    // In production, this would initiate a TON transaction
    addTransaction({
      id: `tx_${Date.now()}`,
      type: 'deposit',
      amount: 1,
      timestamp: Date.now()
    })
  }

  return (
    <div className="min-h-screen bg-game-dark pb-20">
      {/* Header */}
      <div className="glass-panel m-4 p-4">
        <div className="flex items-center justify-between mb-3">
          <Link href="/game" className="text-gray-400 hover:text-white">← Back</Link>
          <h1 className="text-lg font-bold">💳 Wallet</h1>
        </div>
      </div>

      {/* Wallet Connection */}
      <div className="mx-4 glass-panel p-6 mb-4">
        <div className="text-center">
          {wallet ? (
            <>
              <div className="text-4xl mb-4">✅</div>
              <h2 className="text-xl font-bold text-green-400 mb-2">Wallet Connected</h2>
              <p className="text-xs text-gray-400 break-all">
                {address.slice(0, 20)}...{address.slice(-20)}
              </p>
            </>
          ) : (
            <>
              <div className="text-4xl mb-4">🔗</div>
              <h2 className="text-xl font-bold mb-4">Connect TON Wallet</h2>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => tonConnectUI.openModal()}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl font-semibold"
              >
                Connect Wallet
              </motion.button>
            </>
          )}
        </div>
      </div>

      {/* Balances */}
      <div className="mx-4 grid grid-cols-2 gap-3 mb-4">
        <div className="glass-panel p-4 text-center">
          <div className="text-2xl mb-2">💎</div>
          <div className="text-2xl font-bold">{character.crystals}</div>
          <div className="text-xs text-gray-400">Crystals</div>
        </div>
        <div className="glass-panel p-4 text-center">
          <div className="text-2xl mb-2">🪙</div>
          <div className="text-2xl font-bold">{character.gold}</div>
          <div className="text-xs text-gray-400">Gold</div>
        </div>
      </div>

      {/* Total Rewards */}
      <div className="mx-4 glass-panel p-6 mb-4">
        <div className="text-center">
          <div className="text-sm text-gray-400 mb-2">Total Rewards Collected</div>
          <div className="text-3xl font-bold text-game-crystal">{character.totalRewards} 💎</div>
          <div className="text-xs text-gray-500 mt-2">
            ≈ ${(character.totalRewards * 0.001).toFixed(4)} USD
          </div>
        </div>
        
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleClaimRewards}
          disabled={character.totalRewards < 100}
          className={`w-full mt-4 py-3 rounded-xl font-semibold ${
            character.totalRewards >= 100
              ? 'bg-gradient-to-r from-green-600 to-emerald-600'
              : 'bg-gray-700 cursor-not-allowed opacity-50'
          }`}
        >
          {showClaimSuccess ? '✓ Claimed!' : `Claim Rewards (min 100💎)`}
        </motion.button>
      </div>

      {/* Transactions */}
      <div className="mx-4 glass-panel p-4">
        <h3 className="font-semibold mb-3">Recent Transactions</h3>
        {transactions.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No transactions yet</p>
        ) : (
          <div className="space-y-2">
            {transactions.slice(0, 10).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between py-2 border-b border-game-border last:border-0">
                <div className="flex items-center gap-2">
                  <span className={tx.type === 'deposit' ? 'text-green-400' : 'text-red-400'}>
                    {tx.type === 'deposit' ? '📥' : '📤'}
                  </span>
                  <span className="text-sm">{tx.type}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold">{tx.amount}</div>
                  <div className="text-xs text-gray-500">
                    {new Date(tx.timestamp).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 glass-panel border-t border-game-border">
        <div className="grid grid-cols-4 gap-1 p-2">
          <Link href="/game" className="flex flex-col items-center py-2 text-gray-400">
            <span className="text-xl">🏠</span>
            <span className="text-xs mt-1">Home</span>
          </Link>
          <Link href="/game/dungeon" className="flex flex-col items-center py-2 text-gray-400">
            <span className="text-xl">⚔️</span>
            <span className="text-xs mt-1">Dungeon</span>
          </Link>
          <Link href="/game/shop" className="flex flex-col items-center py-2 text-gray-400">
            <span className="text-xl">🛒</span>
            <span className="text-xs mt-1">Shop</span>
          </Link>
          <Link href="/game/wallet" className="flex flex-col items-center py-2 text-purple-400">
            <span className="text-xl">💳</span>
            <span className="text-xs mt-1">Wallet</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function WalletPage() {
  return (
    <Providers>
      <WalletContent />
    </Providers>
  )
}
