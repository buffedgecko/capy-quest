'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useTonConnectUI, useTonWallet } from '@tonconnect/ui-react'
import { useGameStore, CLASS_DATA } from '@/store/gameStore'
import { Providers } from '@/app/providers'

function GameContent() {
  const router = useRouter()
  const { character, addCrystals, heal } = useGameStore()
  const [tonConnectUI] = useTonConnectUI()
  const wallet = useTonWallet()
  const [showMood, setShowMood] = useState(true)

  useEffect(() => {
    if (!character) {
      router.push('/')
    }
  }, [character, router])

  useEffect(() => {
    // Mood indicator
    const interval = setInterval(() => {
      setShowMood(prev => !prev)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  if (!character) return null

  const classData = CLASS_DATA[character.class]
  const hpPercent = (character.hp / character.maxHp) * 100
  const expPercent = (character.exp / character.maxExp) * 100

  const getMoodEmoji = () => {
    switch (character.mood) {
      case 'happy': return '😊'
      case 'hungry': return '😋'
      case 'sleepy': return '😴'
      case 'excited': return '🤩'
      default: return '😊'
    }
  }

  const getStageEmoji = () => {
    switch (character.stage) {
      case 'baby': return '🐣'
      case 'teen': return '🐦'
      case 'adult': return '🦅'
      case 'legendary': return '🐉'
      default: return '✨'
    }
  }

  const handleFeed = () => {
    if (character.gold >= 10) {
      heal(20)
    }
  }

  return (
    <div className="min-h-screen bg-game-dark pb-20">
      {/* Header */}
      <div className="glass-panel m-4 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-white">{character.name}</h1>
            <p className="text-sm text-gray-400">Lv. {character.level} {classData.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="text-game-crystal">💎</span>
              <span className="font-bold">{character.crystals}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-game-gold">🪙</span>
              <span className="font-bold">{character.gold}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Character Display */}
      <div className="relative mx-4 mb-4">
        <div className="glass-panel p-6 text-center">
          {/* Character Sprite */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="character-sprite animate-pulse-glow"
            style={{ color: classData.color }}
          >
            {classData.emoji}
          </motion.div>

          {/* Mood Bubble */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: showMood ? 1 : 0 }}
            className="absolute top-4 right-4 bg-white/10 rounded-full px-3 py-1 text-sm"
          >
            {getMoodEmoji()} {getStageEmoji()}
          </motion.div>

          {/* Level Badge */}
          <div className="mt-4 inline-block bg-gradient-to-r from-purple-600 to-pink-600 rounded-full px-4 py-1 text-sm font-bold">
            Level {character.level}
          </div>

          {/* Stats Bars */}
          <div className="mt-4 space-y-3">
            {/* HP */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-red-400">❤️ HP</span>
                <span>{character.hp}/{character.maxHp}</span>
              </div>
              <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${hpPercent}%` }}
                  className="hp-bar h-full"
                />
              </div>
            </div>

            {/* EXP */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-green-400">✨ EXP</span>
                <span>{character.exp}/{character.maxExp}</span>
              </div>
              <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${expPercent}%` }}
                  className="exp-bar h-full"
                />
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-2 mt-4">
            <div className="bg-game-panel rounded-lg p-2">
              <div className="text-lg">⚔️</div>
              <div className="text-sm font-bold">{character.attack}</div>
              <div className="text-xs text-gray-400">ATK</div>
            </div>
            <div className="bg-game-panel rounded-lg p-2">
              <div className="text-lg">🛡️</div>
              <div className="text-sm font-bold">{character.defense}</div>
              <div className="text-xs text-gray-400">DEF</div>
            </div>
            <div className="bg-game-panel rounded-lg p-2">
              <div className="text-lg">💥</div>
              <div className="text-sm font-bold">{Math.round(character.critRate * 100)}%</div>
              <div className="text-xs text-gray-400">CRIT</div>
            </div>
            <div className="bg-game-panel rounded-lg p-2">
              <div className="text-lg">🏆</div>
              <div className="text-sm font-bold">{character.wins}</div>
              <div className="text-xs text-gray-400">WINS</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mx-4 grid grid-cols-2 gap-3 mb-4">
        <button
          onClick={handleFeed}
          disabled={character.gold < 10 || character.hp >= character.maxHp}
          className="glass-panel p-4 text-center disabled:opacity-50"
        >
          <div className="text-2xl mb-1">🍎</div>
          <div className="text-sm font-semibold">Feed</div>
          <div className="text-xs text-gray-400">10 🪙</div>
        </button>
        <Link href="/game/dungeon" className="glass-panel p-4 text-center">
          <div className="text-2xl mb-1">⚔️</div>
          <div className="text-sm font-semibold">Dungeon</div>
          <div className="text-xs text-gray-400">Battle!</div>
        </Link>
      </div>

      {/* Wallet Status */}
      <div className="mx-4 glass-panel p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Wallet</p>
            {wallet ? (
              <p className="text-xs text-green-400">{wallet.account.address.slice(0, 8)}...{wallet.account.address.slice(-6)}</p>
            ) : (
              <p className="text-xs text-yellow-400">Not connected</p>
            )}
          </div>
          <button
            onClick={() => tonConnectUI.openModal()}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg text-sm font-semibold"
          >
            {wallet ? 'Connected' : 'Connect'}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 glass-panel border-t border-game-border">
        <div className="grid grid-cols-4 gap-1 p-2">
          <Link href="/game" className="flex flex-col items-center py-2 text-purple-400">
            <span className="text-xl">🏠</span>
            <span className="text-xs mt-1">Home</span>
          </Link>
          <Link href="/game/dungeon" className="flex flex-col items-center py-2 text-gray-400 hover:text-white">
            <span className="text-xl">⚔️</span>
            <span className="text-xs mt-1">Dungeon</span>
          </Link>
          <Link href="/game/shop" className="flex flex-col items-center py-2 text-gray-400 hover:text-white">
            <span className="text-xl">🛒</span>
            <span className="text-xs mt-1">Shop</span>
          </Link>
          <Link href="/game/wallet" className="flex flex-col items-center py-2 text-gray-400 hover:text-white">
            <span className="text-xl">💳</span>
            <span className="text-xs mt-1">Wallet</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function GamePage() {
  return (
    <Providers>
      <GameContent />
    </Providers>
  )
}
