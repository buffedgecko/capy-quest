'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore, MONSTERS, CLASS_DATA } from '@/store/gameStore'
import { Providers } from '@/app/providers'

function DungeonContent() {
  const router = useRouter()
  const { character, currentMonster, startBattle, attack, endBattle, battleLog } = useGameStore()
  const [isAttacking, setIsAttacking] = useState(false)
  const [battleState, setBattleState] = useState<'select' | 'battle' | 'result'>('select')
  const [lastDamage, setLastDamage] = useState({ player: 0, monster: 0, crit: false })

  useEffect(() => {
    if (!character) {
      router.push('/')
    }
  }, [character, router])

  useEffect(() => {
    if (currentMonster) {
      setBattleState('battle')
    }
  }, [currentMonster])

  useEffect(() => {
    if (currentMonster && currentMonster.hp <= 0) {
      setBattleState('result')
      endBattle(true)
    }
    if (character && character.hp <= 0) {
      setBattleState('result')
      endBattle(false)
    }
  }, [currentMonster?.hp, character?.hp])

  const handleAttack = useCallback(() => {
    if (isAttacking || !currentMonster) return
    setIsAttacking(true)
    const result = attack()
    setLastDamage({ player: result.damage, monster: result.playerDamage, crit: result.crit })
    setTimeout(() => setIsAttacking(false), 500)
  }, [isAttacking, currentMonster, attack])

  const handleStartBattle = (monsterIndex: number) => {
    startBattle(monsterIndex)
    setBattleState('battle')
  }

  const handleBack = () => {
    setBattleState('select')
  }

  if (!character) return null

  const classData = CLASS_DATA[character.class]
  const hpPercent = (character.hp / character.maxHp) * 100

  const getMonsterForLevel = (index: number) => {
    const baseMonster = MONSTERS[Math.min(index, MONSTERS.length - 1)]
    const scaledHp = Math.floor(baseMonster.hp * (1 + character.dungeonLevel * 0.15))
    return {
      ...baseMonster,
      hp: scaledHp,
      maxHp: scaledHp
    }
  }

  return (
    <div className="min-h-screen bg-game-dark pb-20">
      {/* Header */}
      <div className="glass-panel m-4 p-4">
        <div className="flex items-center justify-between">
          <Link href="/game" className="text-gray-400 hover:text-white">← Back</Link>
          <h1 className="text-lg font-bold">⚔️ Dungeon Lv.{character.dungeonLevel}</h1>
          <div className="flex items-center gap-2">
            <span className="text-game-crystal">💎</span>
            <span>{character.crystals}</span>
          </div>
        </div>
        {/* HP Bar */}
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-red-400">❤️</span>
            <span>{character.hp}/{character.maxHp}</span>
          </div>
          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
            <div className="hp-bar h-full" style={{ width: `${hpPercent}%` }} />
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* Monster Selection */}
        {battleState === 'select' && (
          <motion.div
            key="select"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-4"
          >
            <h2 className="text-xl font-bold mb-4 text-center">Pilih Monster</h2>
            <div className="grid grid-cols-2 gap-3">
              {MONSTERS.slice(0, 5).map((monster, index) => {
                const scaled = getMonsterForLevel(index)
                const canFight = character.level >= monster.level - 1
                return (
                  <motion.button
                    key={monster.id}
                    whileHover={{ scale: canFight ? 1.02 : 1 }}
                    whileTap={{ scale: canFight ? 0.98 : 1 }}
                    onClick={() => canFight && handleStartBattle(index)}
                    disabled={!canFight}
                    className={`glass-panel p-4 text-center ${!canFight ? 'opacity-50' : ''}`}
                  >
                    <div className="text-4xl mb-2">{monster.emoji}</div>
                    <div className="font-semibold">{monster.name}</div>
                    <div className="text-xs text-gray-400 mt-1">Lv. {monster.level}</div>
                    <div className="flex justify-center gap-2 mt-2 text-xs">
                      <span className="text-red-400">❤️{scaled.hp}</span>
                      <span className="text-game-crystal">💎{Math.floor(monster.crystalReward * (1 + character.dungeonLevel * 0.1))}</span>
                    </div>
                    {!canFight && (
                      <div className="text-xs text-red-400 mt-2">🔒 Need Lv.{monster.level - 1}</div>
                    )}
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* Battle Scene */}
        {battleState === 'battle' && currentMonster && (
          <motion.div
            key="battle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-4"
          >
            {/* Battle Arena */}
            <div className="glass-panel p-6 mb-4">
              <div className="flex justify-between items-center">
                {/* Player */}
                <motion.div
                  animate={isAttacking ? { x: [0, 30, 0] } : {}}
                  className="text-center"
                >
                  <div className="character-sprite" style={{ color: classData.color }}>
                    {classData.emoji}
                  </div>
                  <div className="mt-2 text-sm font-bold">{character.name}</div>
                  <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden mt-1">
                    <div className="hp-bar h-full" style={{ width: `${hpPercent}%` }} />
                  </div>
                </motion.div>

                {/* VS */}
                <div className="text-2xl font-bold text-gray-600">VS</div>

                {/* Monster */}
                <motion.div
                  animate={isAttacking ? { x: [0, -30, 0] } : {}}
                  className="text-center"
                >
                  <div className="monster-sprite">
                    {currentMonster.emoji}
                  </div>
                  <div className="mt-2 text-sm font-bold">{currentMonster.name}</div>
                  <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden mt-1">
                    <div className="crystal-bar h-full" style={{ width: `${(currentMonster.hp / currentMonster.maxHp) * 100}%` }} />
                  </div>
                </motion.div>
              </div>

              {/* Damage Numbers */}
              <AnimatePresence>
                {lastDamage.player > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center mt-4"
                  >
                    <span className={`text-2xl font-bold ${lastDamage.crit ? 'text-yellow-400' : 'text-red-400'}`}>
                      {lastDamage.crit && '💥 '}
                      -{lastDamage.player}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Battle Log */}
            <div className="glass-panel p-4 mb-4 h-32 overflow-y-auto">
              {battleLog.slice(-5).map((log, i) => (
                <div key={i} className="text-sm text-gray-300 py-1">{log}</div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleAttack}
                disabled={isAttacking}
                className="py-4 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl font-bold text-lg disabled:opacity-50"
              >
                {isAttacking ? '...' : '⚔️ ATTACK'}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleBack}
                className="py-4 bg-game-panel border border-game-border rounded-xl font-bold text-lg"
              >
                🏃 FLEE
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Result */}
        {battleState === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-4 text-center"
          >
            <div className="glass-panel p-8">
              {character.hp > 0 ? (
                <>
                  <div className="text-6xl mb-4">🎉</div>
                  <h2 className="text-2xl font-bold text-green-400 mb-4">VICTORY!</h2>
                  <p className="text-gray-400 mb-6">Monster defeated!</p>
                </>
              ) : (
                <>
                  <div className="text-6xl mb-4">💀</div>
                  <h2 className="text-2xl font-bold text-red-400 mb-4">DEFEATED</h2>
                  <p className="text-gray-400 mb-6">Recovering...</p>
                </>
              )}
              <button
                onClick={handleBack}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 glass-panel border-t border-game-border">
        <div className="grid grid-cols-4 gap-1 p-2">
          <Link href="/game" className="flex flex-col items-center py-2 text-gray-400">
            <span className="text-xl">🏠</span>
            <span className="text-xs mt-1">Home</span>
          </Link>
          <Link href="/game/dungeon" className="flex flex-col items-center py-2 text-purple-400">
            <span className="text-xl">⚔️</span>
            <span className="text-xs mt-1">Dungeon</span>
          </Link>
          <Link href="/game/shop" className="flex flex-col items-center py-2 text-gray-400">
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

export default function DungeonPage() {
  return (
    <Providers>
      <DungeonContent />
    </Providers>
  )
}
