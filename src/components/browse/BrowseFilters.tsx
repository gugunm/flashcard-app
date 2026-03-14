import type { Category, Difficulty } from '../../lib/types'
import { CATEGORIES, DIFFICULTIES } from '../../lib/constants'
import Select from '../ui/Select'

interface BrowseFiltersProps {
  category: Category | ''
  difficulty: Difficulty | ''
  onCategoryChange: (category: Category | '') => void
  onDifficultyChange: (difficulty: Difficulty | '') => void
}

export default function BrowseFilters({
  category,
  difficulty,
  onCategoryChange,
  onDifficultyChange,
}: BrowseFiltersProps) {
  return (
    <div className="flex gap-3 flex-wrap">
      <div className="w-40">
        <Select
          options={[{ value: '', label: 'All Categories' }, ...CATEGORIES]}
          value={category}
          onChange={(e) => onCategoryChange(e.target.value as Category | '')}
        />
      </div>
      <div className="w-40">
        <Select
          options={[{ value: '', label: 'All Levels' }, ...DIFFICULTIES]}
          value={difficulty}
          onChange={(e) => onDifficultyChange(e.target.value as Difficulty | '')}
        />
      </div>
    </div>
  )
}
