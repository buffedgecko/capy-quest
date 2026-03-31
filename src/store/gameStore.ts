import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Character Types
export type CharacterClass = 'warrior' | 'mage' | 'archer' | 'assassin'
export type CharacterStage = 'baby' | 'teen' | 'adult' | 'legendary'

export interface Character {
  id: string
  name: string
  class: CharacterClass
  stage: CharacterStage
  level: number
  exp: number
  maxExp: number
  hp: number
  maxHp: number
  attack: number
  defense: number
  critRate: number
  crystals: number
  gold: number
  totalRewards: number
  lastFed: number
  lastPlayed: number
  mood: 'happy' | 'hungry' | 'sleepy' | 'excited'
  dungeonLevel: number
  wins: number
  losses: number
  createdAt: number
}

export interface Monster {
  id: string
  name: string
  emoji: string
  hp: number
  maxHp: number
  attack: number
  defense: number
  crystalReward: number
  expReward: number
  level: number
}

export interface ShopItem {
  id: string
  name: string
  emoji: string
  description: string
  price: number
  currency: 'crystals' | 'gold' | 'ton'
  category: 'food' | 'weapon' | 'armor' | 'potion' | 'special'
  effect?: { type: string; value: number }
}

export interface Transaction {
  id: string
  type: 'deposit' | 'purchase' | 'reward'
  amount: number
  item?: string
  timestamp: number
  hash?: string
}

// Character Class Data
export const CLASS_DATA: Record<CharacterClass, {
  name: string
  emoji: string
  color: string
  baseHp: number
  baseAttack: number
  baseDefense: number
  baseCrit: number
  description: string
}> = {
  warrior: {
    name: 'Warrior',
    emoji: '⚔️',
    color: '#ff4444',
    baseHp: 150,
    baseAttack: 25,
    baseDefense: 20,
    baseCrit: 0.1,
    description: 'Tank dengan HP dan Defense tinggi'
  },
  mage: {
    name: 'Mage',
    emoji: '🔮',
    color: '#8844ff',
    baseHp: 80,
    baseAttack: 40,
    baseDefense: 10,
    baseCrit: 0.2,
    description: 'Damage tinggi, defense rendah'
  },
  archer: {
    name: 'Archer',
    emoji: '🏹',
    color: '#44ff44',
    baseHp: 100,
    baseAttack: 30,
    baseDefense: 15,
    baseCrit: 0.25,
    description: 'Seimbang dengan crit rate tinggi'
  },
  assassin: {
    name: 'Assassin',
    emoji: '🗡️',
    color: '#ff44ff',
    baseHp: 70,
    baseAttack: 35,
    baseDefense: 8,
    baseCrit: 0.35,
    description: 'Glass cannon dengan crit tertinggi'
  }
}

// Monster Data
export const MONSTERS: Monster[] = [
  { id: 'slime', name: 'Slime', emoji: '🟢', hp: 30, maxHp: 30, attack: 5, defense: 2, crystalReward: 5, expReward: 10, level: 1 },
  { id: 'goblin', name: 'Goblin', emoji: '👺', hp: 50, maxHp: 50, attack: 8, defense: 3, crystalReward: 10, expReward: 20, level: 2 },
  { id: 'skeleton', name: 'Skeleton', emoji: '💀', hp: 70, maxHp: 70, attack: 12, defense: 5, crystalReward: 15, expReward: 35, level: 3 },
  { id: 'orc', name: 'Orc', emoji: '👹', hp: 100, maxHp: 100, attack: 15, defense: 8, crystalReward: 25, expReward: 50, level: 4 },
  { id: 'demon', name: 'Demon', emoji: '😈', hp: 150, maxHp: 150, attack: 20, defense: 12, crystalReward: 40, expReward: 80, level: 5 },
  { id: 'dragon', name: 'Dragon', emoji: '🐉', hp: 200, maxHp: 200, attack: 30, defense: 15, crystalReward: 75, expReward: 150, level: 6 },
  { id: 'boss', name: 'Dark Lord', emoji: '👿', hp: 300, maxHp: 300, attack: 40, defense: 20, crystalReward: 150, expReward: 300, level: 7 }
]

// Shop Items
export const SHOP_ITEMS: ShopItem[] = [
  // Food
  { id: 'apple', name: 'Apple', emoji: '🍎', description: 'Restore 20 HP', price: 10, currency: 'gold', category: 'food', effect: { type: 'heal', value: 20 } },
  { id: 'meat', name: 'Meat', emoji: '🍖', description: 'Restore 50 HP', price: 25, currency: 'gold', category: 'food', effect: { type: 'heal', value: 50 } },
  { id: 'elixir', name: 'Elixir', emoji: '🧪', description: 'Full HP restore', price: 100, currency: 'gold', category: 'food', effect: { type: 'healFull', value: 100 } },
  
  // Weapons
  { id: 'sword1', name: 'Iron Sword', emoji: '🗡️', description: '+10 Attack', price: 50, currency: 'crystals', category: 'weapon', effect: { type: 'attack', value: 10 } },
  { id: 'sword2', name: 'Fire Sword', emoji: '⚔️', description: '+25 Attack', price: 150, currency: 'crystals', category: 'weapon', effect: { type: 'attack', value: 25 } },
  { id: 'staff', name: 'Magic Staff', emoji: '🪄', description: '+20 Attack, +5% Crit', price: 200, currency: 'crystals', category: 'weapon', effect: { type: 'attackCrit', value: 20 } },
  
  // Armor
  { id: 'shield1', name: 'Iron Shield', emoji: '🛡️', description: '+15 Defense', price: 75, currency: 'crystals', category: 'armor', effect: { type: 'defense', value: 15 } },
  { id: 'armor', name: 'Dragon Armor', emoji: '🦺', description: '+30 Defense', price: 250, currency: 'crystals', category: 'armor', effect: { type: 'defense', value: 30 } },
  
  // Special (TON purchase)
  { id: 'egg', name: 'Mystery Egg', emoji: '🥚', description: 'Hatch random pet', price: 0.5, currency: 'ton', category: 'special' },
  { id: 'revival', name: 'Revival Stone', emoji: '💎', description: 'Revive at full HP', price: 1, currency: 'ton', category: 'special', effect: { type: 'revive', value: 1 } },
  
  // Potions
  { id: 'power', name: 'Power Potion', emoji: '💪', description: '+50% ATK for 3 battles', price: 30, currency: 'crystals', category: 'potion', effect: { type: 'buff', value: 50 } },
  { id: 'iron', name: 'Iron Skin', emoji: '🛡️', description: '+50% DEF for 3 battles', price: 30, currency: 'crystals', category: 'potion', effect: { type: 'defBuff', value: 50 } }
]

interface GameState {
  character: Character | null
  wallet: string | null
  tonBalance: number
  transactions: Transaction[]
  currentMonster: Monster | null
  battleLog: string[]
  isLoading: boolean
  
  // Actions
  createCharacter: (name: string, charClass: CharacterClass) => void
  setWallet: (address: string) => void
  addTransaction: (tx: Transaction) => void
  startBattle: (monsterIndex: number) => void
  attack: () => { damage: number; crit: boolean; playerDamage: number }
  endBattle: (won: boolean) => void
  heal: (amount: number) => void
  buyItem: (itemId: string) => boolean
  addCrystals: (amount: number) => void
  claimRewards: () => number
  resetGame: () => void
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      character: null,
      wallet: null,
      tonBalance: 0,
      transactions: [],
      currentMonster: null,
      battleLog: [],
      isLoading: false,

      createCharacter: (name, charClass) => {
        const classData = CLASS_DATA[charClass]
        const now = Date.now()
        const newChar: Character = {
          id: `char_${now}`,
          name,
          class: charClass,
          stage: 'baby',
          level: 1,
          exp: 0,
          maxExp: 100,
          hp: classData.baseHp,
          maxHp: classData.baseHp,
          attack: classData.baseAttack,
          defense: classData.baseDefense,
          critRate: classData.baseCrit,
          crystals: 50,
          gold: 100,
          totalRewards: 0,
          lastFed: now,
          lastPlayed: now,
          mood: 'happy',
          dungeonLevel: 1,
          wins: 0,
          losses: 0,
          createdAt: now
        }
        set({ character: newChar })
      },

      setWallet: (address) => set({ wallet: address }),

      addTransaction: (tx) => set((state) => ({
        transactions: [tx, ...state.transactions].slice(0, 50)
      })),

      startBattle: (monsterIndex) => {
        const monster = MONSTERS[Math.min(monsterIndex, MONSTERS.length - 1)]
        const scaledMonster: Monster = {
          ...monster,
          id: `monster_${Date.now()}`,
          hp: Math.floor(monster.hp * (1 + (get().character?.dungeonLevel || 1) * 0.1)),
          maxHp: Math.floor(monster.maxHp * (1 + (get().character?.dungeonLevel || 1) * 0.1)),
          attack: Math.floor(monster.attack * (1 + (get().character?.dungeonLevel || 1) * 0.08)),
          crystalReward: Math.floor(monster.crystalReward * (1 + (get().character?.dungeonLevel || 1) * 0.05))
        }
        set({ currentMonster: scaledMonster, battleLog: [`⚔️ Battle started vs ${monster.emoji} ${monster.name}!`] })
      },

      attack: () => {
        const { character, currentMonster } = get()
        if (!character || !currentMonster) return { damage: 0, crit: false, playerDamage: 0 }

        // Player attacks
        const isCrit = Math.random() < character.critRate
        const playerDamage = Math.floor((character.attack * (isCrit ? 2 : 1)) - currentMonster.defense * 0.5)
        const actualPlayerDmg = Math.max(1, playerDamage)

        // Monster attacks back
        const monsterDamage = Math.floor(currentMonster.attack - character.defense * 0.5)
        const actualMonsterDmg = Math.max(1, monsterDamage)

        set((state) => ({
          currentMonster: state.currentMonster ? {
            ...state.currentMonster,
            hp: Math.max(0, state.currentMonster.hp - actualPlayerDmg)
          } : null,
          character: state.character ? {
            ...state.character,
            hp: Math.max(0, state.character.hp - actualMonsterDmg)
          } : null,
          battleLog: [...state.battleLog, 
            `${isCrit ? '💥 CRIT! ' : ''}You dealt ${actualPlayerDmg} damage!`,
            `${currentMonster.emoji} dealt ${actualMonsterDmg} damage!`
          ]
        }))

        return { damage: actualPlayerDmg, crit: isCrit, playerDamage: actualMonsterDmg }
      },

      endBattle: (won) => {
        const { character, currentMonster } = get()
        if (!character || !currentMonster) return

        if (won) {
          const newExp = character.exp + currentMonster.expReward
          const newCrystals = character.crystals + currentMonster.crystalReward
          const levelUp = newExp >= character.maxExp
          
          set((state) => ({
            character: state.character ? {
              ...state.character,
              exp: levelUp ? newExp - state.character.maxExp : newExp,
              maxExp: levelUp ? Math.floor(state.character.maxExp * 1.5) : state.character.maxExp,
              level: levelUp ? state.character.level + 1 : state.character.level,
              crystals: newCrystals,
              gold: state.character.gold + Math.floor(currentMonster.crystalReward * 0.5),
              totalRewards: state.character.totalRewards + currentMonster.crystalReward,
              wins: state.character.wins + 1,
              attack: levelUp ? state.character.attack + 5 : state.character.attack,
              defense: levelUp ? state.character.defense + 3 : state.character.defense,
              maxHp: levelUp ? state.character.maxHp + 20 : state.character.maxHp,
              hp: levelUp ? state.character.maxHp + 20 : state.character.hp
            } : null,
            currentMonster: null,
            battleLog: [...state.battleLog, `🎉 Victory! +${currentMonster.crystalReward} 💎 +${currentMonster.expReward} EXP`]
          }))
        } else {
          set((state) => ({
            character: state.character ? {
              ...state.character,
              losses: state.character.losses + 1,
              hp: Math.floor(state.character.maxHp * 0.3)
            } : null,
            currentMonster: null,
            battleLog: [...state.battleLog, '💀 Defeated! Recovering...']
          }))
        }
      },

      heal: (amount) => set((state) => ({
        character: state.character ? {
          ...state.character,
          hp: Math.min(state.character.maxHp, state.character.hp + amount)
        } : null
      })),

      buyItem: (itemId) => {
        const item = SHOP_ITEMS.find(i => i.id === itemId)
        const { character } = get()
        if (!item || !character) return false

        if (item.currency === 'gold' && character.gold >= item.price) {
          set((state) => ({
            character: state.character ? {
              ...state.character,
              gold: state.character.gold - item.price
            } : null
          }))
          return true
        }
        if (item.currency === 'crystals' && character.crystals >= item.price) {
          set((state) => ({
            character: state.character ? {
              ...state.character,
              crystals: state.character.crystals - item.price
            } : null
          }))
          return true
        }
        return false
      },

      addCrystals: (amount) => set((state) => ({
        character: state.character ? {
          ...state.character,
          crystals: state.character.crystals + amount,
          totalRewards: state.character.totalRewards + amount
        } : null
      })),

      claimRewards: () => {
        const { character } = get()
        if (!character) return 0
        const rewards = Math.floor(character.totalRewards * 0.1)
        set((state) => ({
          character: state.character ? {
            ...state.character,
            totalRewards: 0
          } : null,
          tonBalance: state.tonBalance + (rewards * 0.001)
        }))
        return rewards
      },

      resetGame: () => set({
        character: null,
        wallet: null,
        tonBalance: 0,
        transactions: [],
        currentMonster: null,
        battleLog: []
      })
    }),
    { name: 'capy-quest-store' }
  )
)
