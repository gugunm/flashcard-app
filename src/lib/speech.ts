export function speak(text: string, lang = 'en-US') {
  if (!window.speechSynthesis) return
  stopSpeaking()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = lang
  utterance.rate = 0.9
  window.speechSynthesis.speak(utterance)
}

export function stopSpeaking() {
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel()
  }
}
