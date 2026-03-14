import { useStudyProgress } from '../hooks/useStudyProgress'
import DashboardStats from '../components/dashboard/DashboardStats'
import DueDecksGrid from '../components/dashboard/DueDecksGrid'
import RecentActivity from '../components/dashboard/RecentActivity'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { useAuth } from '../hooks/useAuth'

export default function DashboardPage() {
  const { profile } = useAuth()
  const { stats, loading } = useStudyProgress()

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {profile?.username ?? 'Learner'}!
        </h1>
        <p className="text-gray-500 mt-1">Here's your learning overview</p>
      </div>

      <DashboardStats
        cardsDueToday={stats.cardsDueToday}
        totalCardsLearned={stats.totalCardsLearned}
        studyStreak={stats.studyStreak}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Due for Review</h2>
          <DueDecksGrid decks={stats.dueDecks} />
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <RecentActivity sessions={stats.recentSessions} />
        </div>
      </div>
    </div>
  )
}
