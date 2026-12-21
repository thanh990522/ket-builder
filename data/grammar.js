// Page numbers refer to the PDF. A number instead of a key means the teacher reviews the response.
const mc = 'ABCD'
const lessons = {}
function lesson(id, title, theory, keyPages, exercises) {
  const keys = {}
  const parts = exercises.map(([start, end, answers, options], i) => {
    const values =
      typeof answers === 'number'
        ? Array(answers).fill(null)
        : answers.includes('|')
          ? answers.split('|')
          : options
            ? [...answers]
            : answers.split(' ')
    values.forEach((value, j) => {
      keys['G' + (i + 1) + '_' + (j + 1)] = value
    })
    return {
      start,
      end,
      count: values.length,
      options: typeof options === 'string' ? [...options] : options,
      manual: !values[0],
    }
  })
  lessons[id + 100] = { id, title, keys, book: { id, volume: id > 9 ? 2 : 1, theory, keyPages, parts } }
}
lesson(10, 'Subject–Verb Agreement', 3, 2, [
  [6, 6, "is|were|does work|is wearing|like|enjoys|was|have gone|are|hasn't finished/has not finished"],
  [6, 7, "is|has|come|is|have looked for|knows|are|has|take place|is|was|is|isn't/is not|is|is"],
  [7, 8, 'speak|are swimming|know|is living|beats|wear|have|have sent|is|stay'],
  [8, 9, 'are|has been|consists of|was|live|has stolen|makes|provide|is going to hold|rings'],
  [9, 9, 'is are enjoys speaks are lives are is was has'],
  [9, 10, "are|are have|are|work|has|is|are|is|don't/do not|were|is|was was|have|was|is"],
  [10, 11, 'BBABCABACB', 'ABC'],
  [11, 13, 'BBCACDBDCBADBCD', mc],
  [13, 14, 10],
  [14, 15, 10],
])
lesson(11, 'Question Tags', 16, 2, [
  [23, 23, 'is does did should will has had was might am'],
  [23, 24, "can won't isn't was aren't do shall mustn't did doesn't"],
  [
    24,
    24,
    "don't they|does she|isn't she|did he|didn't they|wasn't he|don't they|aren't they|were there|didn't he",
  ],
  [
    25,
    25,
    "isn't she|wasn't he|aren't we|isn't it|will he|weren't they|are they|am I|wasn't he|aren't they",
  ],
  [
    25,
    26,
    "haven't they|haven't we|hadn't she|haven't I|hasn't she|have I|haven't we|hadn't they|hasn't she|haven't they",
  ],
  [
    26,
    26,
    "can't he|could he|should you|mightn't she|won't we|needn't they|shan't I|need she|must we|need they",
  ],
  [
    26,
    27,
    "aren't I|shall we|will you|will you|wouldn't she|hadn't you|are we|aren't they|doesn't it|won't she",
  ],
  [
    27,
    27,
    "must we|do they|can you|doesn't she|hasn't she|wouldn't he|doesn't she|won't they|didn't there|do they",
  ],
  [28, 28, "isn't wasn't doesn't can't will hadn't must aren't doesn't ought"],
  [28, 28, 'DFJAHBCIGE', 'ABCDEFGHIJ'],
  [29, 29, "can shall was didn't x will would is are will"],
  [29, 29, 'it he they he they you we they you they'],
  [30, 31, 10],
  [31, 32, 'CACBCCBDDA', mc],
  [32, 33, 10],
])
lesson(12, 'Conditional Sentences · Type 0, 1, 2', 34, 3, [
  [40, 40, '0212101120', '012'],
  [40, 41, 10],
  [41, 42, 10],
  [42, 42, 10],
  [42, 43, "will go|gets|don't hurry|would help|ask|will be|saw|would become|comes|would lose"],
  [43, 43, 'if unless unless if if unless if unless if unless'.split(' ').join('|'), ['if', 'unless']],
  [44, 45, 10],
  [45, 45, 'had will shrink could put unless gets were would knew'],
  [45, 46, 'Were|Should|Should|Were|Were|Were|Should|Were|Should|Were', ['Were', 'Should']],
  [46, 47, 10],
  [47, 47, 'EGHIBDAJCF', 'ABCDEFGHIJ'],
  [48, 48, 'will come tastes practice would get were boils will were'],
  [48, 49, 'ADBCABCDDC', mc],
  [49, 50, 10],
  [50, 51, 10],
])
lesson(13, 'Wish Clauses', 52, 2, [
  [54, 54, 'Chọn|Chọn|Bỏ|Bỏ|Bỏ|Chọn|Chọn|Bỏ|Bỏ|Chọn', ['Chọn', 'Bỏ']],
  [54, 55, 'Bỏ|Chọn|Bỏ|Bỏ|Chọn|Bỏ|Bỏ|Chọn|Bỏ|Chọn', ['Chọn', 'Bỏ']],
  [55, 55, "went|called|played|sent|arrived|went|bought|were|didn't keep|won"],
  [
    55,
    56,
    "would go|would buy|would visit|wouldn't ask|wouldn't pay|would cook|would go|wouldn't drive|would help|would be",
  ],
  [56, 56, "wish didn't wishes had would could give we were wouldn't"],
  [57, 58, 10],
  [58, 59, 10],
  [59, 60, 'CBDBDBCBAD', mc],
  [60, 61, 10],
  [61, 62, 10],
])
lesson(14, 'Conjunctions', 63, 3, [
  [
    68,
    68,
    'Simple|Compound|Complex|Simple|Compound|Simple|Complex|Complex|Simple|Simple',
    ['Simple', 'Compound', 'Complex'],
  ],
  [
    69,
    69,
    'dependent|dependent|independent|dependent|independent|dependent|dependent|independent|dependent|independent',
    ['dependent', 'independent'],
  ],
  [69, 70, 'but/yet so nor or or for and or so but/yet'],
  [70, 71, 'when|in case|since|although|after|unless|as though|because|while|as long as'],
  [71, 72, 10],
  [72, 73, 10],
  [73, 74, 'although/though unless because/as so when after if for unless and'],
  [
    74,
    75,
    'a result|moreover|for instance|in conclusion|similarly|on the other hand|subsequently|the whole|in other words|finally',
  ],
  [75, 76, 'CCBABCBDBC', mc],
  [76, 77, 10],
  [77, 78, 10],
])
lesson(15, 'Clauses', 79, 2, [
  [
    92,
    92,
    'although/though|in spite of/despite|in spite of/despite|although/though|in spite of/despite|although/though|although/though|in spite of/despite|in spite of/despite|although/though',
  ],
  [
    92,
    93,
    'because of/due to|because of/due to|because/since/as|because of/due to|for|because of/due to|because/since/as|for|because/since/as|because of/due to',
  ],
  [93, 94, 'so|such|such|such|so|so|so|such|so|such', ['so', 'such']],
  [94, 94, 'too|enough|enough|too|too|enough|too|too|enough|too', ['too', 'enough']],
  [
    95,
    95,
    'in order to/so as to|so that/in order that/so as that|in order to/so as to|in order to/so as to|in order to/so as to|so that/in order that/so as that|so that/in order that/so as that|so that/in order that/so as that|in order to/so as to|so that/in order that/so as that',
  ],
  [95, 96, 'after|while|before|no sooner|since|until|as soon as|by the time|when|whenever'],
  [96, 97, 'so|because of|before|hardly|although|so as to|until|since|for|while'],
  [97, 98, 'BAACBCBBAC', mc],
  [98, 99, 10],
  [100, 100, 10],
])
lesson(16, 'Passive Voice', 101, 4, [
  [
    107,
    107,
    'Passive|Active|Active|Active|Passive|Active|Passive|Passive|Active|Active',
    ['Active', 'Passive'],
  ],
  [108, 108, 'is are is was was be be being be been'],
  [108, 109, 'bought met taken mopped painted mended translated found received won'],
  [109, 112, 45],
  [112, 112, "driven flown by aren't was\u00a0sung is\u00a0watering sent given find cooked"],
  [113, 113, 20],
  [114, 114, 10],
  [114, 115, 10],
  [116, 117, 10],
  [117, 117, 'said call is expected washed keep decorated was by sprinkling'],
  [118, 119, 'BDBBBACBCA', mc],
  [119, 120, 10],
  [120, 121, 10],
  [121, 122, 10],
  [122, 122, 10],
])
lesson(17, 'Reported Speech', 123, 4, [
  [134, 134, 'KHELAIFGCDJB', 'ABCDEFGHIJKL'],
  [
    135,
    135,
    'loved|was listening|had lost|had finished|had been paying|would visit|was going to tell|could dance|might rain|had to work',
  ],
  [
    136,
    137,
    'am|am looking|visited|have lived|had finished|was playing|have been playing|had been reading|will|would|can|may|must|have to',
  ],
  [
    137,
    138,
    'that night|then|the previous day/the day before|that day|the previous week/the week before|the following day/the next day|two months before|the next morning|there|the previous night/the night before',
  ],
  [138, 138, 'told said said tell said told said said tell said told said said told said'],
  [139, 139, 10],
  [139, 140, 10],
  [140, 141, 10],
  [142, 142, 10],
  [143, 145, 25],
  [145, 147, 'CBACDCABADBADCB', mc],
  [147, 148, 10],
  [148, 149, 10],
  [149, 150, 10],
  [150, 151, 10],
])
lesson(18, 'Relative Clauses', 152, 2, [
  [162, 162, 'who/that who/that which/that which/that who who/that which/that where whose whose'],
  [162, 163, 'NDDNDDDNND', 'ND'],
  [163, 164, 'who|who|who who|who|who|that|whom|who|which|who'],
  [164, 165, 'BABABAAABB', 'AB'],
  [165, 165, 10],
  [166, 167, 10],
  [167, 168, 10],
  [168, 170, 'BACABBCDABBBBCCADCBB', mc],
  [170, 171, 10],
  [171, 172, 10],
])
export { lessons }
export function evaluateLesson(activity, answers) {
  const entries = Object.entries(lessons[activity]?.keys || {})
  const norm = (s) =>
    s
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[?,.!]/g, '')
      .replace(/[\s–-]+/g, ' ')
      .trim()
  return Object.fromEntries(
    entries
      .filter(([, k]) => k)
      .map(([id, key]) => {
        const alternatives = key.split('/')
        return [
          id,
          {
            key: alternatives[0],
            alternatives,
            ok: alternatives.some((k) => norm(k) === norm(answers[id] || '')),
          },
        ]
      }),
  )
}

// Volume 1. Each entry is the inclusive range of PDF pages for one exercise.
const nouns =
  'bread freedom meat orange flower food glasses milk dog tree monkey skirt water ball sleep time weather house money motorbike tea rice work furniture student'.split(
    ' ',
  )
lesson(1, 'Nouns', 6, 4, [
  [10, 10, 'UUUCCUCUCCCCUCUUUCUCUUUUC', 'CU'],
  [
    10,
    11,
    'books teeth potatoes watches men bookshelves rooms sheep babies horses women days wolves scarves radios people/persons boxes lives children deer',
  ],
  [11, 11, 'candies bananas scissors dishes watches pencils windows glasses men days'],
  [
    12,
    12,
    'girls toys|wolves|buffaloes/buffalos|ways|candies|mangoes/mangos|glasses|buses|photos|years|radios|stories|keys|countries|wishes',
  ],
  [12, 13, 'brothers sandwiches countries people scarves sheep toys tomatoes buses chopsticks'],
  [13, 14, 'furniture food cheese water soup sugar bread time money smoke'],
  [14, 14, 'biscuits news mice mathematics shelves butter coffee women luggage strawberries'],
  [
    15,
    15,
    'recycling bin|bus driver|flower pot|swimming pool|life jacket|hair dryer|alarm clock|mobile phone|toothbrush|headache',
  ],
  [
    15,
    16,
    'washing machine|mother tongue|traffic jam|bus stop|blackboard|bedroom|housework|sunrise|seafood|classmate',
  ],
  [
    17,
    17,
    'table milk glasses computers meat raincoat food weather questions juice bus roses wishes church men',
  ],
  [17, 18, 'girls|wolves|children|stairs|fish|houses|chess time|bedrooms|sugar tea|kids housework'],
  [18, 20, 'ABCADABBACDACDB', mc],
  [20, 21, 10],
  [21, 22, 10],
  [22, 23, 10],
])
lessons[101].book.parts[0].labels = nouns
lessons[101].book.parts[0].note = 'C = Countable (đếm được) · U = Uncountable (không đếm được)'
lesson(2, 'Pronouns', 24, 3, [
  [27, 27, 'I It hers myself yours him Its Their Our them'],
  [27, 28, 'We|her|it|he|She|they|them|She us|you|her'],
  [29, 29, 'this those that that these that that this these those'],
  [
    29,
    30,
    'nothing something|anybody no one|nobody|someone|anywhere|anywhere|something|somewhere|anything somebody|everybody',
  ],
  [30, 31, 'I|your|we|She|My|her|you me mine|These|It|everyone'],
  [31, 32, 'I|She|we|She|I|he|we|She I|It|He I|my|his|their|Its|her|our|her|their|our|Their'],
  [32, 33, 'my|us|your hers|him|this mine|him|My|me|you|their|Ours|hers|We|mine|Its'],
  [33, 34, "our our parents' their they I his her his our"],
  [34, 35, 'BDDCACCAAC', mc],
  [35, 36, 'BBCABDBADD', mc],
  [36, 37, 'CCBCABBABACBBBC', 'ABC'],
  [37, 38, 10],
  [38, 38, 10],
  [39, 39, 12],
])
lesson(3, 'Articles & Quantifiers', 40, 6, [
  [
    48,
    48,
    'an a a a a x a x a an x a x x a x a a x an a a a a a x a a an a an an a x an x an x a a'
      .split(' ')
      .join('|'),
    ['a', 'an', 'x'],
  ],
  [49, 49, 'the an a an an the an a a the'],
  [49, 50, 'an the a a a the a a a an the the the the a'],
  [50, 50, 'a|the|the|the|a|a x|the|the|the|the|an|a|the|x|an'],
  [51, 51, 'x|the|x|x|x x x|the|the|x|x|x'],
  [51, 52, 'a a the|the the|a the|a an|the an|x the the x|x x|the a x|a a|x'],
  [52, 53, 'x|an|x|x x|the|the the|an a a|x|the|the|a|an|a|the|x the x'],
  [53, 53, 'a|the a|a a|x|the|a the|the the|x an|x|the|the x|a|the the|an the|x x'],
  [54, 54, 'a a a an a a an an an a a an a a a an an a a a'.split(' ').join('|'), ['a', 'an']],
  [55, 55, 'work|an owl|an umbrella|an apple|igloos|a hat|noise|a nonsense|good advice|a piece of'],
  [55, 55, 'JFLAHKBEGCID', 'ABCDEFGHIJKL'],
  [56, 57, 15],
  [57, 59, 'BCBCACACCCCBCAA', 'ABC'],
  [59, 61, 'CBDDDCABAACBADBBABAB', mc],
  [
    61,
    62,
    'any some any any some any some any any some some some any some some any some some any some'
      .split(' ')
      .join('|'),
    ['some', 'any'],
  ],
  [62, 63, 'a|any|some|an some|any|a|any|any|any|an|any|some|some|any|a|some|an|some some|any|some'],
  [
    63,
    64,
    'any no some no any no some no some no some no any any some any no no any some'.split(' ').join('|'),
    ['some', 'any', 'no'],
  ],
  [
    64,
    65,
    'a lot of|much|many|many|many/a lot of|much|a lot of|many/a lot of|many/a lot of|many|many/a lot of|many|many|much|many|much|much/a lot of|a lot of|much|many/a lot of',
  ],
  [
    65,
    65,
    'many|lots of|many|many|lots of|much|many|many much/lots of much|much|many|much|many/lots of|much|many lots of|lots of|many|much|many lots of|lots of|much',
  ],
  [66, 67, 10],
  [
    67,
    67,
    'a few|few|little|much|a little|few|any|some|any|some|any|much|a little|a few|any|a lot of|a little|many|a little|some',
  ],
  [
    68,
    68,
    'enough no|lots of|too much|a lot of|some|much|some some|too much a|enough|All|a few|some|each|some|both',
  ],
  [69, 70, 'CACBACDDCCADCCD', mc],
  [70, 72, 'BACACBABBBAABDAAABBB', mc],
  [72, 73, 10],
  [73, 74, 15],
])
lesson(4, 'Adjectives & Adverbs', 75, 5, [
  [81, 81, 'beautiful|small cosy|nervous final|intelligent|brave|yellow|good|big|silent|comfortable'],
  [81, 82, 'loudly|early|already|quite|next weekend|outside|now|politely|in the living room|often'],
  [82, 82, 'adv adj adj adj adv adj adv adv adv adj'.split(' ').join('|'), ['adj', 'adv']],
  [
    83,
    83,
    'slowly beautifully strongly tidily quietly busily happily hard/hardly carefully quickly fast noisily late/lately easily well honestly early interestingly safely clearly',
  ],
  [83, 84, 'careless nervous easy good funny busy interested wonderful kind surprising'],
  [84, 84, 'safely quietly carefully regularly sadly brightly closely clearly quickly correctly'],
  [
    84,
    85,
    'excited frightening boring annoyed disappointed interested amusing embarrassing shocked exciting',
  ],
  [
    85,
    86,
    'disappointing disappointed|exhausted exhausting|bored boring|confusing confused|pleased pleasant',
  ],
  [86, 86, 8],
  [
    87,
    88,
    'big blue school|new pink Italian leather|small round black Swiss|new white sleeping|tall metal reading|rectangular wooden dining|pretty short Japanese|small brown leather|small modern red|expensive brown silk',
  ],
  [88, 88, 'lately|for a week|last summer|once a day|on the bus|slowly|all day|very'],
  [
    88,
    89,
    'terrible fast|good quickly|well clearly|angry noisily|fast easily|old carefully|early|easily easy|sad sadly|good',
  ],
  [
    89,
    90,
    'bad|an interesting new|exciting|happy|heavy|red sun hat|tired|careful|surprised|confident|rich|quiet|embarrassed|interesting|silent',
  ],
  [
    90,
    91,
    'wonderful|hard|often tells|fast|heavily|carefully|quickly|easy|happily|soft|lazy|luckily|quickly completely|loudly angry|famous destinations',
  ],
  [91, 91, 'BCABACBCAA', 'ABC'],
  [92, 93, 'BDBABCDACBCAADA', mc],
  [93, 94, 8],
  [94, 95, 6],
  [95, 96, 10],
  [96, 96, 10],
])
lessons[104].book.parts[8].labels = [
  'Opinion',
  'Size',
  'Age',
  'Shape',
  'Colour',
  'Origin',
  'Material',
  'Purpose',
]
lesson(5, 'Comparisons', 97, 5, [
  [101, 101, 20],
  [
    102,
    102,
    'bigger|heavier|more interesting|farther/further|older|more expensive|richer|narrower|noisier|better',
  ],
  [
    102,
    103,
    'bigger|more expensive|more polluted|more difficult|hotter|more exciting|healthier|worse|better|smaller',
  ],
  [
    103,
    103,
    'the hottest|the cheapest|the highest|the best|the cleverest|the most difficult|the most crowded|the strongest|the fattest|the coldest',
  ],
  [104, 105, 20],
  [105, 106, 20],
  [106, 106, 15],
  [107, 107, 15],
  [108, 109, 'ACBDACBCBBAADBC', mc],
  [110, 111, 'CCDBCBCADBBCBDA', mc],
  [111, 113, 'CDADDCCBDACCBDC', mc],
  [113, 114, 'DBABBABCCDABDCA', mc],
  [114, 115, 10],
  [116, 116, 10],
  [117, 117, 10],
  [118, 119, 'CCAABDDCDC', mc],
  [119, 121, 'BADACBABAD', mc],
  [121, 122, 10],
  [122, 123, 10],
  [123, 124, 15],
])
lesson(6, 'Modal Verbs', 125, 5, [
  [
    129,
    129,
    "shouldn't/ought not to/had better not|mustn't|would|may/can|have to|need|might/may|can|shall/can|may not/might not",
  ],
  [130, 130, "shouldn't|could|don't have to|mustn't|may|can|may can|must|need|ought to"],
  [130, 131, "can't|would|may|mustn't|could|ought not to|shall|needn't|have to|can"],
  [
    131,
    131,
    "can|couldn't|can/will|has to/must|can/may|mustn't|may|should|don't have to/needn't|must/have to",
  ],
  [132, 132, "may|had better|can|mustn't|doesn't have to/needn't|may|needn't|couldn't|would|have to"],
  [132, 133, "mustn't|should|might|don't have to|may|can't|can|must|ought not to|can"],
  [133, 134, "don't have to|should|can't|must|can|mustn't|should|may|needn't|has to"],
  [134, 134, "must|ought to|can|mustn't|must|should|couldn't|would|had better|would"],
  [
    134,
    135,
    "has to|mustn't|has to|may|need|may|must|would|will|mustn't|has to|needn't|have to|should|can't",
  ],
  [
    135,
    136,
    "can't|would|couldn't can|have to|had better|can|mustn't|can't|must|may|need to|shall|must|needn't|can can't",
  ],
  [136, 138, 'ABCABCDCBAADCDB', mc],
  [138, 139, 'BACDABCABDCCADB', mc],
  [139, 140, 'ADCDBABBDACDCAB', mc],
  [141, 141, 10],
  [142, 143, 'CDDCCCCBAA', mc],
  [143, 145, 'AABACBCDAB', mc],
  [145, 147, 'ABDBABCACB', mc],
  [147, 148, 'ABDBABCACB', mc],
  [149, 149, 10],
  [149, 150, 10],
  [150, 151, 15],
])
lesson(7, 'Prepositions', 152, 4, [
  [160, 160, 'on in on in at in at/on on on in in at at in on at on at in at'],
  [160, 161, 'in in at in at in on on at at'],
  [161, 161, 'in|at|on|in|in|in|on|in|at in|at|in|on|at|on|at'],
  [162, 162, 'on x at on x at on x at at x on at x on/at'],
  [162, 163, 'in at at in in on in on in at on in at in on in on on in on'],
  [163, 163, 'on in on on on in on in on in'],
  [163, 164, 'in in at in on at at at in on'],
  [164, 165, 'on in on on at on on at in on in at on in in'],
  [165, 165, 'from for on to for in about for with of'],
  [165, 166, 'on|from to|to about|for|to|in|for|on|for|in'],
  [166, 166, 'with on for of from with of about at to'],
  [167, 167, 'of for with of of of of/about about of for'],
  [167, 168, 'on in of with of of on to for with'],
  [168, 168, 'on|in|on in|on|at|to|at|on|in|at|in|at|to|in|on'],
  [169, 169, 'in|in|at|in|on|at|on|at|on|in|in|at at|at|x|on'],
  [169, 170, 'in|on|among|in for|at|until on to|at|under|between|after|in front of|in|at|before|at'],
  [170, 171, 'on|in|on|by on|in|on|at|at in|at in|in|beside|in|at|before|at'],
  [171, 172, 'for about of in from on with at of on with in from of with with of to to to'],
  [172, 173, 'CABBCABCBAACACB', 'ABC'],
  [174, 175, 'BBBACCAAABDDCDADDCAA', mc],
  [175, 176, 'ADBDABDDCD', mc],
  [176, 177, 'BADAADDABD', mc],
  [177, 178, 10],
  [178, 179, 10],
  [179, 180, 10],
  [180, 181, 'ACDABCDBAC', mc],
])
lesson(8, 'Verb Forms', 182, 5, [
  [190, 190, 4],
  [190, 191, 'to see|to go|see|to play|do/to do|stay|to play|to go stay|talk|to spend'],
  [
    191,
    192,
    'going|to ride|to drive|opening|taking|painting to paint|crossing|making|laughing at|reading',
  ],
  [192, 192, 'to be/being|to leave|watching|having|to pronounce|eating|playing|tell|fix|to play'],
  [
    193,
    193,
    'to persuade to agree|cooking|singing to concentrate|to buy to ask|to inform|not pursuing|to send|paying|to turn off|meeting',
  ],
  [
    193,
    194,
    'to pay|changing|send|taking|to meet|breaking|to have|to follow|go|to look|to find|to drink|to phone|answering|listening/to listen',
  ],
  [
    194,
    195,
    'to see|typing|to see|surfing|stay|not to be|to have|work|to give up smoking|eating eat|watching|to be|not paying|to live|visiting',
  ],
  [
    195,
    196,
    'to know|leaking|writing|to lock going|not to touch|to give up smoking|not to stay|reading|taking|not to make to play|running/to run|to give|going|teaching|to quit working',
  ],
  [
    196,
    196,
    'speaking|study|talking|to ride|playing|watching|visiting|to water|to meeting|listening to',
  ],
  [197, 197, 'not to drive|to give|living|to drink|watching|playing|eating|collecting|to show|to be'],
  [
    197,
    198,
    'to book to enjoy|to speak|to seeing|to take|sit|to exercise|to find|going|to become|going|cleaning|to borrow|to fix do|doing|to paint',
  ],
  [
    198,
    199,
    'doing|smoking|to understand|going|to stay go|to help|to fix|to retire|to buy|listening|come clapping|helping|to call|not buying to buy|stealing',
  ],
  [
    199,
    200,
    'to arrive|saying|forgetting|helping|playing|to revise|lending|reserving|to complete|to ride having|to make rubbing|drinking|not to be|washing up|fix',
  ],
  [
    200,
    201,
    'to cook|to work|building|playing|to like|making|to drive|drawing|riding|going to go|asking|to know|winning|to use|making',
  ],
  [201, 203, 'BABCCBABACABCBA', 'ABC'],
  [203, 205, 'ABACABDCBACCBACBADCD', mc],
  [205, 207, 'BCABCBACBDBACCCADBBD', mc],
  [207, 208, 'AABCBDACBDCADCBBDDBA', mc],
  [209, 210, 'BCBDCADDBA', mc],
  [211, 213, 'CABDBCDABC', mc],
  [213, 214, 'BADCDBAADB', mc],
  [215, 216, 15],
  [216, 217, 15],
  [217, 219, 15],
  [219, 220, 15],
])
lessons[108].book.parts[0].labels = [
  'V + to V',
  'V + V-ing',
  'V + to V / V-ing (1)',
  'V + to V / V-ing (2)',
]
lesson(9, 'Tenses', 221, 5, [
  [
    230,
    230,
    "is|are|am|visits|is watching|are working|do get|looks|goes|leaves|don't go/do not go|are playing|loves|isn't doing is cleaning/is not doing is cleaning|does come",
  ],
  [
    231,
    231,
    "have lived|have never been|hasn't seen/has not seen|have published|has just washed|have finished|have travelled/have traveled|have ever tried|haven't finished/have not finished|has rained",
  ],
  [
    231,
    232,
    "is cooking|weighs|hasn't taken|is snowing|does Ryan take|have learnt/have learned|aren't reading are talking|are having|haven't contacted|are climbing is|consists of|hasn't met|are always going|have built|thinks is",
  ],
  [
    232,
    232,
    "went|were playing|was were|did attend|was having|wrote|was watching|didn't receive/did not receive|were learning|used to play",
  ],
  [233, 233, 15],
  [234, 234, 15],
  [235, 235, 15],
  [
    236,
    236,
    "will close|are you going to paint|will win|is going to rain|will be|are going to enjoy|will do|am going to read|won't go/will not go|are going to go",
  ],
  [
    236,
    237,
    'am going to play|will do|will be enjoying|are going to travel|will you go|am going to make|will help|are going to move|will be doing|will be|will be waiting|am going to meet|will call|will be having|will be living',
  ],
  [237, 238, 15],
  [
    238,
    239,
    "usually watches|am looking up|is getting|haven't seen|always plays|has known|have never met|is has|have had|have just baked",
  ],
  [239, 240, 10],
  [240, 240, 10],
  [241, 241, 10],
  [241, 242, 'CADDBABCAC', mc],
  [243, 243, 'BDACBACDCD', mc],
  [244, 246, 'CDBABBCCCADBDAC', mc],
  [246, 247, 'ACCBDBADCABCDAA', mc],
  [248, 249, 'BAADDBBCABDBCAD', mc],
  [249, 250, 10],
  [250, 251, 10],
  [251, 254, 'BBDCDCBCBADDCCA', mc],
  [254, 256, 'DABDBBDDADCBABC', mc],
  [257, 258, 'ABDCDABACD', mc],
  [259, 260, 15],
  [260, 261, 15],
])
