// KET keeps its first numbers. Everything of PET has an id below −2000, and its tests start at 9.
export const levels = {
  KET: { cefr: 'A2', exam: 'A2 Key', words: 1100 },
  PET: { cefr: 'B1', exam: 'B1 Preliminary', words: 1959 },
}
// Tests 1–8 are for KET. Of PET, 9–11 come from the Booster and 12–23 from pack files, the last four of an older exam.
export const testName = (test) => (test < 9 ? 'Test ' + test : test < 12 ? 'PET Booster Test ' + (test - 8)
  : test < 20 ? 'PET Test ' + (test - 11) : 'PET Extra Test ' + (test - 19))
export const levelOf = ({ test, activity, id }) => (test ? test > 8 : (activity ?? id) < -2000) ? 'PET' : 'KET'
