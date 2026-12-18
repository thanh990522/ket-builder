// Collins numbers the audio for each test in sequence, five listening parts then two speaking parts.
export const trackNumbers = Array.from({ length: 56 }, (_, i) => i + 1)

export function trackLabel(n) {
  const i = (n - 1) % 7
  const section = i < 5 ? 'Listening ' + (i + 1) : 'Speaking ' + (i - 4)
  return 'Test ' + Math.ceil(n / 7) + ' · ' + section + ' · Track ' + n
}

// Leave unclear names unmapped. Never use Drive listing order as a track number.
export function suggestTrack(filename) {
  if (!/\.mp3$/i.test(filename)) return 0
  const name = filename
    .slice(0, -4)
    .toLowerCase()
    .replace(/[._-]+/g, ' ')
    .trim()
  const test = name.match(/\btest\s*0*([1-8])\b/)
  const skill = name.match(/\b(listening|speaking)\s*(?:part\s*)?0*([1-5])\b/)
  const numbers = [...name.matchAll(/\btrack\s*0*(\d+)\b/g)]
  if (numbers.length > 1) return 0
  const track = Number(numbers[0]?.[1] || name.match(/^0*(\d{1,2})$/)?.[1])
  if (test && skill) {
    const speaking = skill[1] === 'speaking'
    if (speaking && Number(skill[2]) > 2) return 0
    const n = (test[1] - 1) * 7 + (speaking ? 5 : 0) + Number(skill[2])
    return numbers.length && n !== track ? 0 : n
  }
  if (/\b(test|part|listening|speaking)\b/.test(name)) return 0
  return trackNumbers.includes(track) ? track : 0
}
