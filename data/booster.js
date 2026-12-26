import pet from './pet/units.json' with { type: 'json' }

// Each two-page worksheet keeps its printed starting page as a stable reference.
// The classroom uses negative ids to avoid collisions with teacher-created activities.
function topic(art, title, vi, vocabulary, ...pages) {
  return { level: 'KET', art, title, vi, words: vocabulary.split('|').map(pair => pair.split('=')), pages }
}

const ket = [
  topic('⏰', 'Daily life', 'Sinh hoạt hằng ngày',
    'get up=thức dậy|appointment=cuộc hẹn|pick up=đón ai đó|receipt=hóa đơn', 12, 36, 86),
  topic('🏛️', 'Places & buildings', 'Địa điểm và công trình',
    'changing room=phòng thay đồ|lift=thang máy|stairs=cầu thang bộ|nearby=ở gần', 14, 88),
  topic('🛎️', 'Services', 'Dịch vụ và lịch hẹn',
    'cash desk=quầy thu ngân|post office=bưu điện|book a place=đặt chỗ|opening hours=giờ mở cửa', 16, 54, 64),
  topic('🌳', 'The natural world', 'Thế giới tự nhiên',
    'wildlife=động vật hoang dã|lake=hồ|forest=rừng|insect=côn trùng', 18),
  topic('🎒', 'Education & study', 'Trường học và học tập',
    'subject=môn học|equipment=thiết bị|borrow=mượn|field trip=chuyến đi thực tế', 20, 58, 76),
  topic('✈️', 'Travel & holidays', 'Du lịch và kỳ nghỉ',
    'journey=hành trình|roundabout=vòng xuyến|abroad=ở nước ngoài|flight=chuyến bay', 22, 40, 70, 94),
  topic('💬', 'Social interaction', 'Giao tiếp và kết bạn',
    'invite=mời|keep in touch=giữ liên lạc|lend=cho mượn|agree=đồng ý', 24, 38),
  topic('😊', 'Feelings & experiences', 'Cảm xúc và trải nghiệm',
    'excited=hào hứng|afraid=sợ|take care of=chăm sóc|experience=trải nghiệm', 26),
  topic('🎸', 'Hobbies & leisure', 'Sở thích và thời gian rảnh',
    'musical instrument=nhạc cụ|join a club=tham gia câu lạc bộ|practise=luyện tập|bake=nướng bánh', 28, 66, 90),
  topic('⚽', 'Sports & games', 'Thể thao và trò chơi',
    'racket=vợt|score=ghi điểm|team=đội|competition=cuộc thi', 30, 82, 92),
  topic('🎬', 'Entertainment & media', 'Giải trí và truyền thông',
    'stage=sân khấu|audience=khán giả|exhibition=triển lãm|ticket office=quầy vé', 32, 46, 74),
  topic('🚌', 'Transport', 'Phương tiện đi lại',
    'passenger=hành khách|traffic=giao thông|station=nhà ga|return ticket=vé khứ hồi', 34),
  topic('💪', 'Health & exercise', 'Sức khỏe và vận động',
    'go running=chạy bộ|keep fit=giữ gìn sức khỏe|medical centre=trung tâm y tế|advice=lời khuyên', 42, 62),
  topic('🪪', 'Personal identification', 'Thông tin cá nhân và gia đình',
    'surname=họ|relative=họ hàng, người thân|cousin=anh chị em họ|wedding=đám cưới', 44, 84),
  topic('🍕', 'Food & drink', 'Đồ ăn và thức uống',
    'order=gọi món|waitress=nữ phục vụ|meal=bữa ăn|bring=mang đến', 48, 78),
  topic('👕', 'Clothes', 'Quần áo và phụ kiện',
    'scarf=khăn quàng|trainers=giày thể thao|try on=thử đồ|size=kích cỡ', 50),
  topic('⛅', 'The weather', 'Thời tiết',
    'storm=cơn bão, giông|fog=sương mù|cloudy=nhiều mây|get wet=bị ướt', 52),
  topic('🛍️', 'Shopping', 'Mua sắm và giá cả',
    'price=giá tiền|cheap=rẻ|spend=chi tiêu|shop assistant=nhân viên bán hàng', 56, 80),
  topic('📅', 'Making plans', 'Lập kế hoạch',
    'rent=thuê|available=còn trống|in advance=từ trước, sớm hơn|diary=sổ ghi lịch', 60),
  topic('📱', 'Social media & technology', 'Mạng xã hội và công nghệ',
    'download=tải xuống|laptop=máy tính xách tay|memory=bộ nhớ|website=trang web', 68),
  topic('🏠', 'House & home', 'Nhà ở và đồ dùng',
    'shelf=kệ|furniture=đồ nội thất|curtains=rèm cửa|cupboard=tủ đựng đồ', 72),
]

// Short, ungraded teaching activities written for each worksheet. * marks the answer.
const warmups = {
  12: ['Thói quen hằng ngày', 'Mia ___ to school every day.', '*walks|walk', 'Với chủ ngữ số ít Mia, thêm -s vào động từ ở hiện tại đơn.'],
  14: ['Đọc biển chỉ dẫn', 'The lift is broken. Please use the ___.', 'keys|*stairs', 'Tìm lý do và hành động được yêu cầu trên biển báo.'],
  16: ['Hiểu thông báo dịch vụ', 'Please ___ your ticket at the desk.', '*collect|arrive', 'Collect your ticket có nghĩa là nhận vé. Đọc kỹ nơi nhận và thời gian.'],
  18: ['Thiên nhiên và sở thích', 'I like taking photos of birds. — ___', 'Neither do I.|*So do I.', 'Dùng So do I để đồng tình với câu khẳng định ở hiện tại đơn.'],
  20: ['Các môn học', 'We ___ a museum last Friday.', '*visited|visit', 'Last Friday chỉ một thời điểm đã qua. Dùng quá khứ đơn.'],
  22: ['Kỳ nghỉ và chỉ đường', 'Take the second turning ___ the left.', 'at|*on', 'Take the second turning on the left nghĩa là rẽ ở ngã thứ hai bên trái.'],
  24: ['Kết bạn trực tuyến', '___ told you about this club?', '*Who|Where', 'Dùng Who để hỏi về người đã thực hiện hành động.'],
  26: ['Kể về trải nghiệm', 'Have you ___ climbed a mountain?', 'yet|*ever', 'Dùng Have you ever + phân từ quá khứ để hỏi về trải nghiệm.'],
  28: ['Âm nhạc và sở thích', 'My sister plays ___ drums.', 'a|*the', 'Dùng play the với tên nhạc cụ. Khi đọc, tìm cả lý do nhân vật chọn nhạc cụ.'],
  30: ['Các môn thể thao', 'Do you ___ tennis on Sunday?', '*play|do', 'Học theo cụm play tennis, go swimming và do gymnastics.'],
  32: ['Buổi biểu diễn', 'Shall we ___ to the concert?', 'going|*go', 'Sau Shall we dùng động từ nguyên mẫu để đưa ra lời đề nghị.'],
  34: ['So sánh cách di chuyển', 'This train is ___ than the bus.', '*faster|fastest', 'Than báo hiệu phép so sánh hơn. Với fast, thêm -er.'],
  36: ['Trao đổi qua email', 'How often ___ your friend write?', 'do|*does', 'Dùng does với your friend và giữ write ở dạng nguyên mẫu.'],
  38: ['Lời mời và hồi đáp', 'Would you like ___ us?', '*to join|joining', 'Would you like to + động từ là một cách mời lịch sự.'],
  40: ['Kế hoạch du lịch', 'We’re going ___ visit our aunt.', 'for|*to', 'Dùng be going to + động từ để kể về một kế hoạch.'],
  42: ['Email rủ bạn chạy bộ', '___ meet in the park tomorrow?', '*Shall we|Do we can', 'Viết một câu cho mỗi ý trong đề. Dùng câu hỏi để thống nhất thời gian.'],
  44: ['Phản hồi thư mời', 'You can stay ___ my family.', 'on|*with', 'Stay with someone nghĩa là ở nhà ai đó. Gạch ra ba câu hỏi trước khi viết.'],
  46: ['Thay đổi lịch hẹn', 'I’m sorry, ___ I can’t come.', '*but|so', 'Sau lời xin lỗi, hãy nêu lý do rồi đề xuất một ngày khác.'],
  48: ['Kể chuyện tại quán ăn', 'They ordered lunch. ___ they paid the bill.', '*Then|Before', 'Kể theo thứ tự ba tranh. Dùng Then để nối hai hành động liên tiếp.'],
  50: ['Câu chuyện mua quần áo', 'Lily saw a jacket and tried ___ on.', 'them|*it', 'Dùng it để thay cho một món đồ số ít và them cho danh từ số nhiều.'],
  52: ['Thời tiết bất ngờ', 'We were eating when it ___ to rain.', '*started|starts', 'Dùng quá khứ tiếp diễn cho bối cảnh và quá khứ đơn cho sự việc bất ngờ.'],
  54: ['Địa điểm và giờ hẹn', 'The bank is next ___ the café.', 'at|*to', 'Next to nghĩa là ngay bên cạnh. So sánh vị trí các tòa nhà trong tranh trước khi nghe.'],
  56: ['Giờ mở cửa và giá tiền', 'A quarter past six is ___.', '*6.15|6.45', 'Past là số phút đã qua, còn to là số phút còn lại đến giờ tiếp theo.'],
  58: ['Đồ dùng học tập', 'Could you ___ me your ruler?', 'borrow|*lend', 'Lend là cho ai mượn. Borrow là mượn từ người khác.'],
  60: ['Đặt chỗ cho kỳ nghỉ', 'The trip starts ___ Monday.', 'in|*on', 'Dùng on với ngày, in với tháng và at với giờ. Đọc nhãn từng ô để đoán loại thông tin.'],
  62: ['Thông tin phòng khám', 'You should ___ a doctor.', '*see|to see', 'Sau should dùng động từ nguyên mẫu. Nghe kỹ cách đánh vần tên riêng.'],
  64: ['Lịch học và học phí', 'Our course starts ___ October.', '*in|at', 'Dùng in với tháng và on với ngày cụ thể. Chú ý thay đổi giữa các đợt học.'],
  66: ['Lớp nhạc và lễ hội', 'We practise ___ half past five.', 'on|*at', 'At đi với giờ cụ thể. Phân biệt giờ đến và giờ bắt đầu biểu diễn.'],
  68: ['Chọn mua máy tính', 'The computer was ___ last year.', 'make|*made', 'Bị động ở quá khứ dùng was hoặc were với phân từ quá khứ.'],
  70: ['Hành trình sắp tới', 'I’m ___ to Paris tomorrow.', '*flying|fly', 'Dùng hiện tại tiếp diễn cho lịch trình đã chốt. Nghe kỹ thứ tự điểm đến.'],
  72: ['Đồ vật trong nhà', 'Where ___ the lamp?', 'does|*is', 'Đưa is lên trước danh từ khi hỏi vị trí một đồ vật.'],
  74: ['Phim, sách và sân khấu', 'I was ___ by the film.', '*excited|exciting', 'Excited tả cảm xúc của người xem. Exciting tả bộ phim.'],
  76: ['Thông báo ở trường', 'You must ___ your book.', 'to bring|*bring', 'Sau must dùng động từ nguyên mẫu. Trong thông báo, chú ý điều gì đã thay đổi.'],
  78: ['Chuẩn bị buổi dã ngoại', 'How ___ milk do we need?', '*much|many', 'Milk không đếm được. Dùng how many với danh từ đếm được số nhiều.'],
  80: ['Các cửa hàng', 'Can I ___ these shoes on?', 'wear|*try', 'Try on nghĩa là thử đồ. Khi nghe, phân biệt món định mua với món đã mua.'],
  82: ['Trại thể thao', 'How about ___ swimming?', '*going|go', 'How about + V-ing dùng để đề xuất một hoạt động.'],
  84: ['Giới thiệu bản thân', '___ did you start learning English?', 'How often|*When', 'When hỏi thời điểm. Mở rộng câu trả lời bằng một chi tiết về lớp học của em.'],
  86: ['Lịch sinh hoạt', 'I ___ go to bed early.', '*usually|am usually', 'Đặt trạng từ tần suất trước động từ thường và sau động từ be.'],
  88: ['Nơi em sống', 'How many parks ___ in your town?', 'is there|*are there', 'Với danh từ số nhiều, dùng are there. Kể thêm về công viên em yêu thích.'],
  90: ['Hoạt động lúc rảnh', 'I enjoy ___ with friends.', '*cooking|cook', 'Sau enjoy dùng V-ing. Khi nói về tranh, thêm lý do với because.'],
  92: ['Các môn thể thao dưới nước', 'I think sailing ___ exciting.', 'are|*is', 'Dùng I think + ý kiến và giải thích bằng một ví dụ.'],
  94: ['Kỳ nghỉ yêu thích', 'I prefer camping ___ staying in a hotel.', '*to|than', 'Nêu sở thích với prefer A to B, sau đó nói vì sao em chọn A.'],
}

// PET has 15 parts with three worksheets each, on pages 12–100 of its own book.
export const topics = [...ket, ...pet.topics.map(topic => ({ level: 'PET', ...topic }))]

export const boosters = {}
for (const topic of topics) {
  const { level } = topic
  for (const page of topic.pages) {
    const group = Math.floor((page - 12) / 6)
    // The number of parts in each skill, in the order of the book.
    const parts = level === 'PET' ? [6, 2, 4, 3] : [5, 2, 5, 2]
    let num = group + 1, at = 0
    while (num > parts[at]) num -= parts[at++]
    const skill = ['Reading', 'Writing', 'Listening', 'Speaking'][at]
    if (level === 'PET') {
      const { name, warmup: [prompt, choices, tip] } = pet.units[page]
      const track = skill === 'Listening' ? (page - 58) / 2 : null
      const id = -3000 - page
      boosters[id] = {
        id, level, page, skill, num, track, name, topic, group,
        title: topic.title + ' · ' + skill + ' ' + num,
        warmup: { prompt, choices, tip },
        paper: 'pet/booster/' + page + '.json',
        audio: track && 'pet/audio/' + page + '.mp3',
      }
      continue
    }
    if (skill === 'Writing') num += 5
    const track = skill === 'Listening' ? (page - 48) / 2 : page === 22 ? 1 : page === 26 ? 2 : null
    const [name, prompt, options, tip] = warmups[page]
    boosters[-page] = {
      id: -page, level, page, skill, num, track, name, topic, group,
      title: topic.title + ' · ' + skill + ' ' + num,
      warmup: { prompt, choices: options.split('|'), tip },
      paper: 'booster/' + page + '/paper.json',
      audio: track && 'booster/audio/' + track + '.mp3',
    }
  }
}

const sequence = (letter, count) => Array.from({ length: count }, (_, i) => letter + (i + 1))

// The parts of B1 Preliminary: how many questions, and the letters to choose from.
const petParts = {
  Reading: [[5, 'ABC'], [5, 'ABCDEFGH'], [5, 'ABCD'], [5, 'ABCDEFGH'], [6, 'ABCD'], [6]],
  Writing: [[], []],
  Listening: [[7, 'ABC'], [6, 'ABC'], [6], [6, 'ABC']],
  Speaking: [[], [], []],
}
// The exam before 2020. A part that has another place or form than today also names its layout (petTasks.jsx).
const olderParts = {
  Reading: [[5, 'ABC'], [5, 'ABCDEFGH'], [10, 'AB'], [5, 'ABCD', 'R3'], [10, 'ABCD']],
  Writing: [[5, null, 'sentences'], [0, null, 'task'], [0, null, 'task']],
  Listening: [[7, 'ABC'], [6, 'ABC'], [6], [6, 'AB']],
  // Its tests leave out Part 1, the questions about oneself.
  Speaking: [null, [0, null, 'frame'], [0, null, 'frame']],
}
function petPart({ skill, num, track, audio }, frame = petParts) {
  const [count, options, type] = frame[skill][num - 1]
  return {
    skill, num, track, audio, options: options ? [...options] : null, manual: !count,
    ids: count ? sequence(skill[0], count) : [skill[0] + num], ...(type && { type }),
  }
}

export function boosterParts(unit) {
  if (unit.level === 'PET') return [petPart(unit)]
  const { skill, num, track, audio } = unit
  const count = skill === 'Reading' ? [6, 7, 5, 6, 6][num - 1] : skill === 'Listening' ? 5 : 1
  const first = skill === 'Speaking' ? num : skill === 'Writing' ? 25 + num : 1
  const manual = skill === 'Writing' || skill === 'Speaking'
  const options = manual || (skill === 'Reading' && num === 5) || (skill === 'Listening' && num === 2)
    ? null : [...(skill === 'Listening' && num === 5 ? 'ABCDEFGH' : 'ABC')]
  const parts = [{
    skill, num, options, manual, track: skill === 'Listening' ? track : null, audio,
    ids: Array.from({ length: count }, (_, i) => skill[0] + (first + i)),
  }]
  if (track && skill === 'Reading') {
    parts.push({
      skill: 'Listening', num: 'Bonus', track, audio, bonus: true, options: track === 1 ? ['A', 'B'] : null,
      ids: sequence('L', 8),
    })
  }
  return parts
}

// A Booster test of PET is made of the Exam tasks: the first, second or third worksheet of every part.
// Its questions keep the numbers of their part, as the recordings do: L2_1 is question 1 of Listening Part 2.
export const petTests = [1, 2, 3].map(n => ({
  id: -5000 - n, test: 8 + n, title: 'PET Booster Test ' + n,
  units: Array.from({ length: 15 }, (_, group) => boosters[-3012 - 6 * group - 2 * (n - 1)]),
}))
function boosterTest({ units }) {
  return units.map(unit => {
    const part = petPart(unit)
    const { ids, manual, num } = part
    return { ...part, unit, ids: manual ? ids : ids.map(id => id[0] + num + '_' + id.slice(1)) }
  })
}
// A practice test from a pack file (pack.js) counts through its papers, as R1–R32 and L1–L25 of today's exam.
// The book of packs 1–8 gives each test eight tracks, four of them for Listening. Packs 9–12 have the older exam,
// with four tracks for each test and two tests on each CD.
function packTest(number) {
  const older = number > 8
  const next = { R: 1, W: 1, L: 1 }
  return Object.entries(older ? olderParts : petParts).flatMap(([skill, parts]) => parts.flatMap((has, i) => {
    if (!has) return []
    const track = skill !== 'Listening' ? null : (older ? (number - 9) % 2 * 4 : 8 * (number - 1)) + i + 1
    const part = petPart({ skill, num: i + 1, track, audio: track && 'L' + (i + 1) + '.mp3' }, older ? olderParts : petParts)
    if (skill !== 'Speaking') part.ids = part.ids.map(() => skill[0] + next[skill[0]]++)
    return older && track ? { ...part, disc: number < 11 ? 1 : 2 } : part
  }))
}
export function testParts(test, skill = 'all') {
  const parts = test > 11 ? packTest(test - 11) : boosterTest(petTests[test - 9])
  return parts.filter(part => skill === 'all' || part.skill === skill)
}
export function gradeTest(test, skill, answers, keys) {
  return Object.fromEntries(testParts(test, skill).flatMap(({ unit, ids, manual }) => {
    if (manual) return []
    const given = Object.fromEntries(ids.map(id => [id[0] + id.split('_')[1], answers[id]]))
    const results = gradeBooster(keys[-unit.id], given)
    return ids.map(id => [id, results[id[0] + id.split('_')[1]]])
  }))
}

export function normalizeBoosterAnswer(text) {
  const value = text.trim().toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ').replace(/[.!?]+$/, '')
  if (/^\d[\d -]{5,}$/.test(value)) return value.replace(/[ -]/g, '')
  return value.replace(/^£\s+/, '£')
    .replace(/(\d)\.00(?=\s*(?:[ap]\.?m)?$)/, '$1:00')
    .replace(/(\d|five|nine|eight)\s*([ap])\.?\s*m$/, '$1 $2m')
}
export function gradeBooster({ keys }, answers) {
  return Object.fromEntries(Object.entries(keys).map(([id, alternatives]) => {
    const value = normalizeBoosterAnswer(answers[id] || '')
    const ok = alternatives.some(option => normalizeBoosterAnswer(option) === value)
    return [id, { key: alternatives[0], ok, alternatives }]
  }))
}

// Reuse the current marking rules for reviews and totals, including submissions
// made before a spelling or time variant was added or a pack was corrected.
// Leave stored attempts intact.
export function boosterScore(attempt, evaluate) {
  if (!attempt.finished || !(['booster', 'practice'].includes(attempt.kind) || attempt.test > 8)) return {}
  const results = Object.values(attempt.result || evaluate(attempt))
  return { correct: results.filter(entry => entry.ok).length, total: results.length }
}
