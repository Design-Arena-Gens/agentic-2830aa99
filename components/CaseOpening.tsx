'use client'

import { Canvas } from '@react-three/fiber'
import { useState, useCallback } from 'react'
import Scene from './Scene'

interface Reward {
  name: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  color: string
}

const rewards: Reward[] = [
  { name: 'Dragon Sword', rarity: 'legendary', color: '#ff9500' },
  { name: 'Phoenix Wings', rarity: 'legendary', color: '#ff9500' },
  { name: 'Celestial Crown', rarity: 'legendary', color: '#ff9500' },
  { name: 'Shadow Blade', rarity: 'epic', color: '#a335ee' },
  { name: 'Thunder Staff', rarity: 'epic', color: '#a335ee' },
  { name: 'Mystic Armor', rarity: 'epic', color: '#a335ee' },
  { name: 'Crystal Shield', rarity: 'epic', color: '#a335ee' },
  { name: 'Silver Ring', rarity: 'rare', color: '#0070dd' },
  { name: 'Gold Amulet', rarity: 'rare', color: '#0070dd' },
  { name: 'Magic Potion', rarity: 'rare', color: '#0070dd' },
  { name: 'Steel Dagger', rarity: 'rare', color: '#0070dd' },
  { name: 'Bronze Coin', rarity: 'common', color: '#9d9d9d' },
  { name: 'Wood Plank', rarity: 'common', color: '#9d9d9d' },
  { name: 'Stone', rarity: 'common', color: '#9d9d9d' },
]

const getRarityWeights = () => ({
  legendary: 0.02,
  epic: 0.08,
  rare: 0.25,
  common: 0.65,
})

const selectReward = (): Reward => {
  const weights = getRarityWeights()
  const rand = Math.random()

  let rarity: Reward['rarity']
  if (rand < weights.legendary) {
    rarity = 'legendary'
  } else if (rand < weights.legendary + weights.epic) {
    rarity = 'epic'
  } else if (rand < weights.legendary + weights.epic + weights.rare) {
    rarity = 'rare'
  } else {
    rarity = 'common'
  }

  const rewardsOfRarity = rewards.filter(r => r.rarity === rarity)
  return rewardsOfRarity[Math.floor(Math.random() * rewardsOfRarity.length)]
}

export default function CaseOpening() {
  const [isOpening, setIsOpening] = useState(false)
  const [currentReward, setCurrentReward] = useState<Reward | null>(null)
  const [totalOpened, setTotalOpened] = useState(0)
  const [rarityCounts, setRarityCounts] = useState({
    legendary: 0,
    epic: 0,
    rare: 0,
    common: 0,
  })

  const handleOpen = useCallback(() => {
    if (isOpening) return

    setIsOpening(true)
    setCurrentReward(null)

    setTimeout(() => {
      const reward = selectReward()
      setCurrentReward(reward)
      setTotalOpened(prev => prev + 1)
      setRarityCounts(prev => ({
        ...prev,
        [reward.rarity]: prev[reward.rarity] + 1,
      }))

      setTimeout(() => {
        setIsOpening(false)
      }, 500)
    }, 3000)
  }, [isOpening])

  const handleCloseReward = () => {
    setCurrentReward(null)
  }

  return (
    <>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene isOpening={isOpening} reward={currentReward} />
      </Canvas>

      <div className="ui-overlay">
        <h1 className="title">MYSTERY CASE OPENING</h1>

        <div className="stats">
          <div><span className="stat-label">Total Opened:</span> {totalOpened}</div>
          <div><span className="stat-label" style={{ color: '#ff9500' }}>Legendary:</span> {rarityCounts.legendary}</div>
          <div><span className="stat-label" style={{ color: '#a335ee' }}>Epic:</span> {rarityCounts.epic}</div>
          <div><span className="stat-label" style={{ color: '#0070dd' }}>Rare:</span> {rarityCounts.rare}</div>
          <div><span className="stat-label" style={{ color: '#9d9d9d' }}>Common:</span> {rarityCounts.common}</div>
        </div>

        <button
          className="open-button"
          onClick={handleOpen}
          disabled={isOpening}
        >
          {isOpening ? 'Opening...' : 'Open Case'}
        </button>

        {currentReward && !isOpening && (
          <div className={`reward-display rarity-${currentReward.rarity}`}>
            <div className="reward-title">You received:</div>
            <div className="reward-name">{currentReward.name}</div>
            <button className="close-reward-button" onClick={handleCloseReward}>
              Claim Reward
            </button>
          </div>
        )}
      </div>
    </>
  )
}
