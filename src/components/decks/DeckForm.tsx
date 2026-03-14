import { useState } from 'react'
import type { Category, Difficulty } from '../../lib/types'
import { CATEGORIES, DIFFICULTIES } from '../../lib/constants'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Select from '../ui/Select'

interface DeckFormData {
  title: string
  description: string | null
  category: Category
  difficulty: Difficulty
  is_public: boolean
}

interface DeckFormProps {
  initialData?: Partial<DeckFormData>
  onSubmit: (data: DeckFormData) => Promise<void>
  submitLabel: string
  loading?: boolean
}

export default function DeckForm({
  initialData,
  onSubmit,
  submitLabel,
  loading,
}: DeckFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? '')
  const [description, setDescription] = useState(initialData?.description ?? '')
  const [category, setCategory] = useState<Category>(initialData?.category ?? 'vocabulary')
  const [difficulty, setDifficulty] = useState<Difficulty>(initialData?.difficulty ?? 'beginner')
  const [isPublic, setIsPublic] = useState(initialData?.is_public ?? false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await onSubmit({
      title,
      description: description || null,
      category,
      difficulty,
      is_public: isPublic,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">
      <Input
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g., Common English Idioms"
        required
      />
      <div className="space-y-1">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What will you learn from this deck?"
          rows={3}
          className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>
      <Select
        label="Category"
        options={CATEGORIES}
        value={category}
        onChange={(e) => setCategory(e.target.value as Category)}
      />
      <Select
        label="Difficulty"
        options={DIFFICULTIES}
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value as Difficulty)}
      />
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={isPublic}
          onChange={(e) => setIsPublic(e.target.checked)}
          className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
        />
        <span className="text-sm text-gray-700">Make this deck public</span>
      </label>
      <Button type="submit" disabled={loading}>
        {loading ? 'Saving...' : submitLabel}
      </Button>
    </form>
  )
}
