import { Link } from 'react-router'
import Button from '../components/ui/Button'

const features = [
  {
    icon: '📚',
    title: 'Create Custom Decks',
    description: 'Build flashcard decks for vocabulary, grammar, phrases, and idioms.',
  },
  {
    icon: '🔄',
    title: 'Spaced Repetition',
    description: 'Smart scheduling ensures you review cards at the optimal time for retention.',
  },
  {
    icon: '📊',
    title: 'Track Progress',
    description: 'Monitor your learning with detailed stats, streaks, and session history.',
  },
  {
    icon: '🌍',
    title: 'Community Decks',
    description: 'Browse and clone public decks created by other learners.',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-indigo-600">FlashCard English</h1>
        <div className="flex gap-3">
          <Link to="/auth/login">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link to="/auth/register">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 py-20 text-center max-w-3xl mx-auto">
        <h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Master English with
          <span className="text-indigo-600"> Smart Flashcards</span>
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Build vocabulary, learn grammar, and practice phrases with interactive flashcards
          powered by spaced repetition for maximum retention.
        </p>
        <Link to="/auth/register">
          <Button size="lg" className="text-lg px-8 py-4">
            Start Learning for Free
          </Button>
        </Link>
      </section>

      {/* Features */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="text-lg font-semibold text-gray-900 mt-3 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 text-center text-sm text-gray-400 border-t border-gray-100">
        FlashCard English &mdash; Learn smarter, not harder.
      </footer>
    </div>
  )
}
