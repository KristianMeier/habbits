import type { Habit } from './habits'

const XP_PER_DAY = 10
const XP_STEP = 50

export interface LevelProgress {
  level: number
  /** XP earned since the current level started. */
  current: number
  /** XP needed to go from the current level to the next. */
  needed: number
}

export function totalXp(habits: Habit[]): number {
  return habits.reduce((xp, habit) => xp + new Set(habit.doneOn).size * XP_PER_DAY, 0)
}

export function levelProgress(xp: number): LevelProgress {
  let level = 1
  let current = xp
  while (current >= level * XP_STEP) {
    current -= level * XP_STEP
    level += 1
  }
  return { level, current, needed: level * XP_STEP }
}
