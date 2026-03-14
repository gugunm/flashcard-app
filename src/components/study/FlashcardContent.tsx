import SpeakButton from '../ui/SpeakButton'

interface FlashcardContentProps {
  text: string
  subtext?: string | null
  imageUrl?: string | null
  showSpeakButton?: boolean
}

export default function FlashcardContent({ text, subtext, imageUrl, showSpeakButton = true }: FlashcardContentProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 sm:p-6 text-center gap-2">
      {imageUrl && (
        <img
          src={imageUrl}
          alt=""
          draggable="false"
          className="max-h-28 sm:max-h-36 w-auto object-contain rounded-lg select-none"
        />
      )}
      <div className="flex items-center justify-center gap-1 w-full">
        <p className="text-base sm:text-xl font-semibold text-gray-900 wrap-break-word">{text}</p>
        {showSpeakButton && <SpeakButton text={text} />}
      </div>
      {subtext && (
        <p className="text-sm text-gray-500 italic">{subtext}</p>
      )}
    </div>
  )
}
