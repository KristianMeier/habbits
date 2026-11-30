import type { Habit } from '../habits'
import { levelProgress, totalXp } from '../xp'

export function LevelBar({ habits }: { habits: Habit[] }) {
  const { level, current, needed } = levelProgress(totalXp(habits))
  const xpText = `${current} / ${needed} XP`
  return (
    <div className="level">
      <strong>Level {level}</strong>
      <span>{xpText}</span>
      <progress
        aria-label={`Progress to level ${level + 1}`}
        aria-valuetext={xpText}
        value={current}
        max={needed}
      />
    </div>
  )
}
