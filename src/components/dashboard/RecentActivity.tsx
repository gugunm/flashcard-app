import type { StudySession } from '../../lib/types'
import { timeAgo } from '../../lib/utils'

interface RecentActivityProps {
  sessions: StudySession[]
}

export default function RecentActivity({ sessions }: RecentActivityProps) {
  if (sessions.length === 0) {
    return (
      <p className="text-sm text-gray-500 py-4">No study sessions yet. Start studying to see your activity!</p>
    )
  }

  return (
    <div className="space-y-3">
      {sessions.map((session) => (
        <div key={session.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
          <div>
            <p className="text-sm font-medium text-gray-900">
              Studied {session.cards_studied} cards
            </p>
            <p className="text-xs text-gray-400">{timeAgo(session.studied_at)}</p>
          </div>
          <div className="flex gap-2 text-xs">
            <span className="text-emerald-600">{session.easy_count} easy</span>
            <span className="text-amber-600">{session.medium_count} med</span>
            <span className="text-red-600">{session.hard_count} hard</span>
          </div>
        </div>
      ))}
    </div>
  )
}
