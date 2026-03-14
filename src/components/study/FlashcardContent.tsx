interface FlashcardContentProps {
  text: string
  subtext?: string | null
  imageUrl?: string | null
}

export default function FlashcardContent({ text, subtext, imageUrl }: FlashcardContentProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 sm:p-6 text-center gap-2">
      {imageUrl && (
        <img
          src={imageUrl}
          alt=""
          className="max-h-28 sm:max-h-36 w-auto object-contain rounded-lg"
        />
      )}
      <p className="text-base sm:text-xl font-semibold text-gray-900 wrap-break-word w-full">{text}</p>
      {subtext && (
        <p className="text-sm text-gray-500 italic">{subtext}</p>
      )}
    </div>
  )
}
