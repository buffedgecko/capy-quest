'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore, CLASS_DATA, CharacterClass } from '@/store/gameStore'
import { Providers } from './providers'

function CreateCharacterContent() {
  const router = useRouter()
  const { character, createCharacter } = useGameStore()
  const [name, setName] = useState('')
  const [selectedClass, setSelectedClass] = useState<CharacterClass>('warrior')
  const [step, setStep] = useState(1)

  useEffect(() => {
    if (character) {
      router.push('/game')
    }
  }, [character, router])

  const handleCreate = () => {
    if (name.trim()) {
      createCharacter(name.trim(), selectedClass)
    }
  }

  const classes: CharacterClass[] = ['warrior', 'mage', 'archer', 'assassin']

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-game-dark">
      {/* Background Effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl mb-4"
          >
            ⚔️
          </motion.div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            CAPY QUEST
          </h1>
          <p className="text-gray-400 mt-2">Idle RPG Adventure</p>
        </div>

        {/* Character Creation */}
        <div className="glass-panel p-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h2 className="text-xl font-semibold mb-4 text-center">Nama Karakter</h2>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan nama..."
                  className="w-full px-4 py-3 bg-game-panel border border-game-border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition"
                  maxLength={15}
                />
                <button
                  onClick={() => name.trim() && setStep(2)}
                  disabled={!name.trim()}
                  className="w-full mt-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-500 hover:to-pink-500 transition"
                >
                  Lanjut →
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h2 className="text-xl font-semibold mb-4 text-center">Pilih Kelas</h2>
                
                {/* Character Preview */}
                <div className="flex justify-center mb-6">
                  <motion.div
                    key={selectedClass}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="character-sprite animate-float"
                    style={{ color: CLASS_DATA[selectedClass].color }}
                  >
                    {CLASS_DATA[selectedClass].emoji}
                  </motion.div>
                </div>

                {/* Class Selection */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {classes.map((cls) => {
                    const data = CLASS_DATA[cls]
                    const isSelected = selectedClass === cls
                    return (
                      <motion.button
                        key={cls}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedClass(cls)}
                        className={`p-3 rounded-xl border-2 transition ${
                          isSelected
                            ? 'border-purple-500 bg-purple-500/20'
                            : 'border-game-border bg-game-panel hover:border-gray-600'
                        }`}
                      >
                        <div className="text-2xl mb-1" style={{ color: data.color }}>
                          {data.emoji}
                        </div>
                        <div className="font-semibold text-sm">{data.name}</div>
                        <div className="text-xs text-gray-400 mt-1">{data.description}</div>
                      </motion.button>
                    )
                  })}
                </div>

                {/* Stats Preview */}
                <div className="bg-game-panel rounded-xl p-4 mb-4">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-red-400">❤️</span>
                      <span>HP: {CLASS_DATA[selectedClass].baseHp}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-orange-400">⚔️</span>
                      <span>ATK: {CLASS_DATA[selectedClass].baseAttack}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-blue-400">🛡️</span>
                      <span>DEF: {CLASS_DATA[selectedClass].baseDefense}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-400">💥</span>
                      <span>CRIT: {Math.round(CLASS_DATA[selectedClass].baseCrit * 100)}%</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 bg-game-panel border border-game-border rounded-xl font-semibold hover:bg-gray-700 transition"
                  >
                    ← Kembali
                  </button>
                  <button
                    onClick={handleCreate}
                    className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl font-semibold hover:from-green-500 hover:to-emerald-500 transition"
                  >
                    Mulit! 🎮
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-gray-500 text-sm">
          Powered by TON Blockchain
        </div>
      </motion.div>
    </div>
  )
}

export default function HomePage() {
  return (
    <Providers>
      <CreateCharacterContent />
    </Providers>
  )
}
