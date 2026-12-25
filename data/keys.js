// Collins A2 Key for Schools, pp. 200–203. Each row preserves part boundaries.
const keys = [
  [
    'CBCABA CABABCA CCAAB CABACB',
    'about as too you and are',
    'BCCAB',
    [
      '8 pm/8 p.m./eight pm/eight p.m./20:00/8:00 pm',
      'midnight/twelve am/12 am/12:00 am/00:00',
      '20/twenty',
      '£2.00/2.00/2/two/£2',
      '020 876 9719',
    ],
    'CCBAA ABACB HGCFB',
  ],
  [
    'BCABCA ABACACA BACAB CAABCC',
    'on to about were/are do or',
    'CBACC',
    ['10/ten', 'Ernest', '1.99/£1.99', '50,000/fifty thousand', '5.30/5:30/five thirty/half past five'],
    'ABCCA BABCA AFDHC',
  ],
  [
    'ACBCBC CABACBC CBCAC BCABCA',
    'and/but is/gets to/till/until you does the',
    'CBABC',
    ['7.30/7:30/seven thirty/half past seven', 'Pankhurst', 'Monday', '3/three', 'hat'],
    'BAACA BCABC BHDAC',
  ],
  [
    'ABBCAB ABCACBA CBBCA BACBCB',
    'my any the to of lot',
    'ACBCA',
    ['Lyon', '4th/fourth/4', '11/eleven', '50/£50/fifty', 'family'],
    'BBCAA BCABB GEHFD',
  ],
  [
    'CCABAC BCCABBA BCABA CABCAB',
    'with do a from/for i if/whether',
    'CCABC',
    ['Campbell', '10.30/10:30/ten thirty/half past ten', '3/three', 'milk', '180'],
    'CCABA BBABC CAFEG',
  ],
  [
    'BCCBCA BCABBAC BCACA BCABAC',
    'or if have on/this him goes/is',
    'ABBCB',
    ['7,000/6,700', 'river', '17/seventeen', '1/one', '5th/fifth/5'],
    'BCBAC ABABC CHBAG',
  ],
  [
    'BCABBC CABBCAA BACAC CABCAB',
    'not and/so a for when/if you',
    'CACAB',
    ['24/24th', 'lake', '2/two', 'old', 'bags'],
    'BCABB CBACA HADGB',
  ],
  [
    'ABBCAB BCACABA BCACC ACBCAA',
    'at it going never a/the too',
    'BCAAB',
    ['dirty', '15/fifteen', '24,000/twenty-four thousand', '3/three', 'exciting'],
    'ABCCA ACBBA DBFAG',
  ],
]

export const solutions = keys.map(([reading, words, first, gaps, last]) => ({
  Reading: [...reading.replaceAll(' ', ''), ...words.split(' ')],
  Listening: [...first, ...gaps, ...last.replaceAll(' ', '')],
}))

function normalize(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/(\d),(?=\d{3}\b)/g, '$1')
    .replace(/(\d)\s+(?=\d)/g, '$1')
    .replace(/\s*([ap])\.?m\.?$/, '$1m')
    .replace(/-/g, ' ')
}

export function grade(test, skill, answers) {
  const result = {}
  for (const [section, values] of Object.entries(solutions[test - 1])) {
    if (skill !== 'all' && skill !== section) continue
    values.forEach((value, index) => {
      const id = section[0] + (index + 1)
      const options = value.split('/')
      const ok = options.some((option) => normalize(option) === normalize(answers[id] || ''))
      result[id] = { key: options[0], ok }
      if (options.length > 1) result[id].alternatives = options
    })
  }
  return result
}
