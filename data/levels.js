// KET keeps its first numbers. Everything of PET has an id below −2000, and its tests start at 9.
export const levels = {
  KET: { cefr: 'A2', exam: 'A2 Key', words: 1100 },
  PET: { cefr: 'B1', exam: 'B1 Preliminary', words: 1959 },
}
// “Test 3” of KET, “PET Test 1”.
export const testName = (test) => (test > 8 ? 'PET Test ' + (test - 8) : 'Test ' + test)
export const levelOf = ({ test, activity, id }) => (test ? test > 8 : (activity ?? id) < -2000) ? 'PET' : 'KET'
