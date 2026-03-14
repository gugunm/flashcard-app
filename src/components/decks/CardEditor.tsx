import { useState, useRef } from 'react'
import { validateImageFile } from '../../lib/image-utils'
import Button from '../ui/Button'
import Input from '../ui/Input'

interface CardEditorProps {
  onSave: (card: {
    front_text: string
    front_subtext: string | null
    back_text: string
    back_subtext: string | null
    front_image_url: string | null
    back_image_url: string | null
  }) => Promise<void>
  onUploadImage?: (file: File) => Promise<string | null>
  onDeleteImage?: (url: string) => Promise<void>
  initialData?: {
    front_text: string
    front_subtext: string | null
    back_text: string
    back_subtext: string | null
    front_image_url: string | null
    back_image_url: string | null
  }
  onCancel?: () => void
}

export default function CardEditor({ onSave, onUploadImage, onDeleteImage, initialData, onCancel }: CardEditorProps) {
  const [frontText, setFrontText] = useState(initialData?.front_text ?? '')
  const [frontSubtext, setFrontSubtext] = useState(initialData?.front_subtext ?? '')
  const [backText, setBackText] = useState(initialData?.back_text ?? '')
  const [backSubtext, setBackSubtext] = useState(initialData?.back_subtext ?? '')
  const [frontImageUrl, setFrontImageUrl] = useState<string | null>(initialData?.front_image_url ?? null)
  const [backImageUrl, setBackImageUrl] = useState<string | null>(initialData?.back_image_url ?? null)
  const [frontPreview, setFrontPreview] = useState<string | null>(initialData?.front_image_url ?? null)
  const [backPreview, setBackPreview] = useState<string | null>(initialData?.back_image_url ?? null)
  const [frontFile, setFrontFile] = useState<File | null>(null)
  const [backFile, setBackFile] = useState<File | null>(null)
  const [imageError, setImageError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const frontInputRef = useRef<HTMLInputElement>(null)
  const backInputRef = useRef<HTMLInputElement>(null)

  function handleFileSelect(side: 'front' | 'back', file: File | undefined) {
    if (!file) return
    const error = validateImageFile(file)
    if (error) {
      setImageError(error)
      return
    }
    setImageError(null)
    const preview = URL.createObjectURL(file)
    if (side === 'front') {
      setFrontFile(file)
      setFrontPreview(preview)
    } else {
      setBackFile(file)
      setBackPreview(preview)
    }
  }

  async function removeImage(side: 'front' | 'back') {
    if (side === 'front') {
      if (frontImageUrl && onDeleteImage) await onDeleteImage(frontImageUrl)
      setFrontImageUrl(null)
      setFrontPreview(null)
      setFrontFile(null)
      if (frontInputRef.current) frontInputRef.current.value = ''
    } else {
      if (backImageUrl && onDeleteImage) await onDeleteImage(backImageUrl)
      setBackImageUrl(null)
      setBackPreview(null)
      setBackFile(null)
      if (backInputRef.current) backInputRef.current.value = ''
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    let finalFrontUrl = frontImageUrl
    let finalBackUrl = backImageUrl

    if (frontFile && onUploadImage) {
      finalFrontUrl = await onUploadImage(frontFile)
    }
    if (backFile && onUploadImage) {
      finalBackUrl = await onUploadImage(backFile)
    }

    await onSave({
      front_text: frontText,
      front_subtext: frontSubtext || null,
      back_text: backText,
      back_subtext: backSubtext || null,
      front_image_url: finalFrontUrl,
      back_image_url: finalBackUrl,
    })

    if (!initialData) {
      setFrontText('')
      setFrontSubtext('')
      setBackText('')
      setBackSubtext('')
      setFrontImageUrl(null)
      setBackImageUrl(null)
      setFrontPreview(null)
      setBackPreview(null)
      setFrontFile(null)
      setBackFile(null)
      if (frontInputRef.current) frontInputRef.current.value = ''
      if (backInputRef.current) backInputRef.current.value = ''
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-xl p-4 space-y-3">
      {imageError && (
        <div className="p-2 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {imageError}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-700">Front Side</h4>
          <Input
            placeholder="Term or question"
            value={frontText}
            onChange={(e) => setFrontText(e.target.value)}
            required
          />
          <Input
            placeholder="Pronunciation / Part of speech (optional)"
            value={frontSubtext}
            onChange={(e) => setFrontSubtext(e.target.value)}
          />
          <div>
            <label className="block text-xs text-gray-500 mb-1">Image (optional)</label>
            {frontPreview ? (
              <div className="relative inline-block">
                <img src={frontPreview} alt="Front" className="h-20 rounded-lg object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage('front')}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center hover:bg-red-600"
                >
                  x
                </button>
              </div>
            ) : (
              <input
                ref={frontInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleFileSelect('front', e.target.files?.[0])}
                className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
              />
            )}
          </div>
        </div>
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-700">Back Side</h4>
          <Input
            placeholder="Definition or answer"
            value={backText}
            onChange={(e) => setBackText(e.target.value)}
            required
          />
          <Input
            placeholder="Example sentence (optional)"
            value={backSubtext}
            onChange={(e) => setBackSubtext(e.target.value)}
          />
          <div>
            <label className="block text-xs text-gray-500 mb-1">Image (optional)</label>
            {backPreview ? (
              <div className="relative inline-block">
                <img src={backPreview} alt="Back" className="h-20 rounded-lg object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage('back')}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center hover:bg-red-600"
                >
                  x
                </button>
              </div>
            ) : (
              <input
                ref={backInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleFileSelect('back', e.target.files?.[0])}
                className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
              />
            )}
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={loading}>
          {loading ? 'Saving...' : initialData ? 'Update Card' : 'Add Card'}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}
