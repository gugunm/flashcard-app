import { Link } from 'react-router'
import Button from '../ui/Button'

interface SessionSummaryProps {
  stats: {
    cardsStudied: number
    easyCount: number
    mediumCount: number
    hardCount: number
    durationSeconds: number
  }
  deckId: string
}

export default function SessionSummary({ stats, deckId }: SessionSummaryProps) {
  const minutes = Math.floor(stats.durationSeconds / 60)
  const seconds = stats.durationSeconds % 60

  return (
    <div className="max-w-md mx-auto text-center py-12">
      <div className="text-5xl mb-4">🎉</div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Session Complete!</h2>
      <p className="text-gray-500 mb-8">Great job studying! Here's your summary:</p>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-3xl font-bold text-indigo-600">{stats.cardsStudied}</p>
            <p className="text-sm text-gray-500">Cards Studied</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-900">
              {minutes}:{seconds.toString().padStart(2, '0')}
            </p>
            <p className="text-sm text-gray-500">Duration</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Easy</span>
            <div className="flex items-center gap-2">
              <div className="w-32 bg-gray-100 rounded-full h-2">
                <div
                  className="bg-emerald-500 h-2 rounded-full"
                  style={{
                    width: stats.cardsStudied
                      ? `${(stats.easyCount / stats.cardsStudied) * 100}%`
                      : '0%',
                  }}
                />
              </div>
              <span className="text-sm font-medium text-gray-700 w-8">{stats.easyCount}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Medium</span>
            <div className="flex items-center gap-2">
              <div className="w-32 bg-gray-100 rounded-full h-2">
                <div
                  className="bg-amber-500 h-2 rounded-full"
                  style={{
                    width: stats.cardsStudied
                      ? `${(stats.mediumCount / stats.cardsStudied) * 100}%`
                      : '0%',
                  }}
                />
              </div>
              <span className="text-sm font-medium text-gray-700 w-8">{stats.mediumCount}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Hard</span>
            <div className="flex items-center gap-2">
              <div className="w-32 bg-gray-100 rounded-full h-2">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{
                    width: stats.cardsStudied
                      ? `${(stats.hardCount / stats.cardsStudied) * 100}%`
                      : '0%',
                  }}
                />
              </div>
              <span className="text-sm font-medium text-gray-700 w-8">{stats.hardCount}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <Link to={`/decks/${deckId}`}>
          <Button variant="secondary">Back to Deck</Button>
        </Link>
        <Link to="/dashboard">
          <Button>Go to Dashboard</Button>
        </Link>
      </div>
    </div>
  )
}
