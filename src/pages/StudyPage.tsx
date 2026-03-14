import { useParams, Link } from 'react-router'
import { useStudySession } from '../hooks/useStudySession'
import StudyView from '../components/study/StudyView'
import SessionSummary from '../components/study/SessionSummary'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'

export default function StudyPage() {
  const { deckId } = useParams()
  const { cards, loading, stats, sessionComplete, rateCard, completeSession } =
    useStudySession(deckId)

  if (loading) return <LoadingSpinner />

  if (cards.length === 0) {
    return (
      <EmptyState
        title="No cards to study"
        description="This deck doesn't have any cards yet. Add some cards first!"
      />
    )
  }

  if (sessionComplete) {
    return <SessionSummary stats={stats} deckId={deckId!} />
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-900">Study Session</h1>
        <Link to={`/decks/${deckId}`}>
          <Button variant="ghost" size="sm">Exit</Button>
        </Link>
      </div>
      <StudyView cards={cards} onRate={rateCard} onComplete={completeSession} />
    </div>
  )
}
