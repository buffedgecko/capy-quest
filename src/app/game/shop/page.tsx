'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore, SHOP_ITEMS, CLASS_DATA } from '@/store/gameStore'
import { Providers } from '@/app/providers'

function ShopContent() {
  const router = useRouter()
  const { character, buyItem } = useGameStore()
  const [activeTab, setActiveTab] = useState<'all' | 'food' | 'weapon' | 'armor' | 'special'>('all')
  const [purchaseSuccess, setPurchaseSuccess] = useState<string | null>(null)

  if (!character) {
    router.push('/')
    return null
  }

  const classData = CLASS_DATA[character.class]

  const filteredItems = activeTab === 'all' 
    ? SHOP_ITEMS 
    : SHOP_ITEMS.filter(item => item.category === activeTab)

  const handleBuy = (itemId: string) => {
    const success = buyItem(itemId)
    if (success) {
      setPurchaseSuccess(itemId)
      setTimeout(() => setPurchaseSuccess(null), 2000)
    }
  }

  const canAfford = (item: typeof SHOP_ITEMS[0]) => {
    if (item.currency === 'gold') return character.gold >= item.price
    if (item.currency === 'crystals') return character.crystals >= item.price
    return false // TON purchases handled separately
  }

  const tabs: Array<{id: typeof activeTab; label: string; emoji: string}> = [
    { id: 'all', label: 'All', emoji: '📦' },
    { id: 'food', label: 'Food', emoji: '🍎' },
    { id: 'weapon', label: 'Weapons', emoji: '⚔️' },
    { id: 'armor', label: 'Armor', emoji: '🛡️' },
    { id: 'special', label: 'Special', emoji: '✨' }
  ]

  return (
    <div className="min-h-screen bg-game-dark pb-20">
      {/* Header */}
      <div className="glass-panel m-4 p-4">
        <div className="flex items-center justify-between mb-3">
          <Link href="/game" className="text-gray-400 hover:text-white">← Back</Link>
          <h1 className="text-lg font-bold">🛒 Toko</h1>
        </div>
        <div className="flex justify-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-game-gold">🪙</span>
            <span className="font-bold">{character.gold}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-game-crystal">💎</span>
            <span className="font-bold">{character.crystals}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mx-4 mb-4 overflow-x-auto">
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600'
                  : 'bg-game-panel border border-game-border'
              }`}
            >
              {tab.emoji} {tab.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Shop Items */}
      <div className="mx-4 grid grid-cols-2 gap-3">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => {
            const affordable = canAfford(item)
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`glass-panel p-4 ${!affordable ? 'opacity-60' : ''}`}
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">{item.emoji}</div>
                  <div className="font-semibold text-sm">{item.name}</div>
                  <div className="text-xs text-gray-400 mt-1">{item.description}</div>
                </div>
                
                <div className="flex justify-center items-center gap-1 mt-3 mb-3">
                  {item.currency === 'gold' && (
                    <>
                      <span className="text-game-gold">🪙</span>
                      <span className="font-bold">{item.price}</span>
                    </>
                  )}
                  {item.currency === 'crystals' && (
                    <>
                      <span className="text-game-crystal">💎</span>
                      <span className="font-bold">{item.price}</span>
                    </>
                  )}
                  {item.currency === 'ton' && (
                    <>
                      <span className="text-blue-400">🔷</span>
                      <span className="font-bold">{item.price} TON</span>
                    </>
                  )}
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleBuy(item.id)}
                  disabled={!affordable}
                  className={`w-full py-2 rounded-lg text-sm font-semibold transition ${
                    purchaseSuccess === item.id
                      ? 'bg-green-500'
                      : affordable
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600'
                        : 'bg-gray-700 cursor-not-allowed'
                  }`}
                >
                  {purchaseSuccess === item.id ? '✓ Bought!' : 'Buy'}
                </motion.button>
              </motion.div>
            )
          })}
        </AnimatePresence>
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
          <Link href="/game/shop" className="flex flex-col items-center py-2 text-purple-400">
            <span className="text-xl">🛒</span>
            <span className="text-xs mt-1">Shop</span>
          </Link>
          <Link href="/game/wallet" className="flex flex-col items-center py-2 text-gray-400">
            <span className="text-xl">💳</span>
            <span className="text-xs mt-1">Wallet</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function ShopPage() {
  return (
    <Providers>
      <ShopContent />
    </Providers>
  )
}
