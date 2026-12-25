import ket from '../data/decks.json'
import pet from '../data/pet/decks.json'

export const deckOf = ({ level, id }) => (level === 'PET' ? pet : ket)[id]
