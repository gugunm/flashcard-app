import type { Rating } from '../../lib/types'
import Button from '../ui/Button'

interface RatingButtonsProps {
  onRate: (rating: Rating) => void
  disabled?: boolean
}

const ratings: { value: Rating; label: string; color: string }[] = [
  { value: 'hard', label: 'Hard', color: 'bg-red-600 hover:bg-red-700 text-white' },
  { value: 'medium', label: 'Medium', color: 'bg-amber-500 hover:bg-amber-600 text-white' },
  { value: 'easy', label: 'Easy', color: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
]

export default function RatingButtons({ onRate, disabled }: RatingButtonsProps) {
  return (
    <div className="flex flex-col items-center gap-3 mt-4">
      <span className="text-sm text-gray-500">How well did you know this?</span>
      <div className="flex gap-2 sm:gap-3 w-full sm:w-auto justify-center">
        {ratings.map((r) => (
          <Button
            key={r.value}
            onClick={() => onRate(r.value)}
            disabled={disabled}
            className={`${r.color} flex-1 sm:flex-none`}
            size="sm"
          >
            {r.label}
          </Button>
        ))}
      </div>
    </div>
  )
}
