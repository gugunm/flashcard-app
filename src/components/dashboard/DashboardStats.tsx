interface DashboardStatsProps {
  cardsDueToday: number
  totalCardsLearned: number
  studyStreak: number
}

const statItems = [
  { key: 'cardsDueToday', label: 'Cards Due Today', icon: '📝', color: 'text-indigo-600' },
  { key: 'totalCardsLearned', label: 'Cards Learned', icon: '🧠', color: 'text-emerald-600' },
  { key: 'studyStreak', label: 'Day Streak', icon: '🔥', color: 'text-orange-600' },
] as const

export default function DashboardStats(props: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {statItems.map((item) => (
        <div key={item.key} className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{item.icon}</span>
            <div>
              <p className={`text-2xl font-bold ${item.color}`}>
                {props[item.key]}
              </p>
              <p className="text-sm text-gray-500">{item.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
