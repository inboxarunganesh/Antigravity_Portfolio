export interface GitHubDay {
  date: string
  count: number
  week: number
  weekday: number
}

export interface GitHubStats {
  username: string
  profileUrl: string
  totalContributions: number
  activeDays: number
  longestStreak: number
  mostInOneDay: number
  weeksCount: number
  days: GitHubDay[]
}

export function computeGitHubStats(
  days: GitHubDay[],
  totalOverride?: number,
): GitHubStats {
  let activeDays = 0
  let longestStreak = 0
  let currentStreak = 0
  let mostInOneDay = 0
  let sum = 0
  let maxWeek = 0

  for (const d of days) {
    sum += d.count
    if (d.week > maxWeek) maxWeek = d.week
    if (d.count > mostInOneDay) mostInOneDay = d.count
    if (d.count > 0) {
      activeDays += 1
      currentStreak += 1
      if (currentStreak > longestStreak) longestStreak = currentStreak
    } else {
      currentStreak = 0
    }
  }

  return {
    username: 'inboxarunganesh',
    profileUrl: 'https://github.com/inboxarunganesh',
    totalContributions: totalOverride ?? sum,
    activeDays,
    longestStreak,
    mostInOneDay,
    weeksCount: maxWeek + 1,
    days,
  }
}

// Verified snapshot from GitHub GraphQL API for inboxarunganesh
const SNAPSHOT_ACTIVE_DAYS: Record<string, number> = {
  '2026-03-19': 2,
  '2026-03-20': 2,
  '2026-03-21': 1,
  '2026-03-22': 1,
  '2026-03-23': 6,
  '2026-03-24': 1,
  '2026-04-01': 2,
  '2026-04-04': 2,
  '2026-12-03': 2,
  '2026-12-28': 1,
  '2026-12-29': 2,
}

const START_DATE = '2025-12-28'
const TOTAL_DAYS = 367
const TOTAL_SNAPSHOT = 22

function buildSnapshotDays(): GitHubDay[] {
  const start = new Date(START_DATE + 'T00:00:00Z')
  const result: GitHubDay[] = []
  let week = 0
  for (let i = 0; i < TOTAL_DAYS; i++) {
    const cur = new Date(start.getTime() + i * 86400000)
    const iso = cur.toISOString().slice(0, 10)
    const weekday = cur.getUTCDay()
    if (i > 0 && weekday === 0) week += 1
    result.push({
      date: iso,
      count: SNAPSHOT_ACTIVE_DAYS[iso] ?? 0,
      week,
      weekday,
    })
  }
  return result
}

export const GITHUB_SNAPSHOT: GitHubStats = computeGitHubStats(
  buildSnapshotDays(),
  TOTAL_SNAPSHOT,
)
