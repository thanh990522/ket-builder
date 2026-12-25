import React, { useState } from 'react'
import { Check, RotateCw, X } from 'lucide-react'
import tips from '../data/booster/tips.json'
import corrections from '../data/booster/corrections.json'
import pet from '../data/pet/units.json' with { type: 'json' }
import { Modal } from './common'
import { Art } from './art'
import { Paged, useNarrow } from './flow'

function VocabCard({ word, meaning }) {
  const [show, flip] = useState(false)
  return <button aria-pressed={show} onClick={() => flip(!show)} lang={show ? 'vi' : 'en'}>
    {show ? meaning : word}<RotateCw size={14} />
  </button>
}

function QuickCheck({ prompt, choices, tip }) {
  const [answer, select] = useState(null)
  return (
    <>
      <p lang="en">{prompt}</p>
      <div className="actions">
        {choices.map(option => {
          const right = option.startsWith('*')
          const active = answer === option
          return <button key={option} className={'soft ' + (active ? right ? 'hit' : 'miss' : '')}
            aria-pressed={active} onClick={() => select(option)}>
            {option.replace('*', '')}{active && (right ? <Check size={16} /> : <X size={16} />)}
          </button>
        })}
      </div>
      {answer && <p role="status">{answer.startsWith('*') ? 'Chính xác! ' : 'Thử lại nhé. '}{tip}</p>}
    </>
  )
}

export function Warmup({ unit, close }) {
  const source = unit.level === 'PET' ? pet : { tips, corrections }
  const [prompt, first, second, tip] = source.corrections[unit.group]
  const narrow = useNarrow()
  const sections = <>
    <section>
      <h3><Art of="🃏" />{unit.topic.title}</h3>
      <p>Chạm vào thẻ để xem nghĩa.</p>
      <div className="flips">
        {unit.topic.words.map(([word, meaning]) => <VocabCard key={word} {...{ word, meaning }} />)}
      </div>
    </section>
    <section><h3><Art of="🎯" />Thử sức · Không tính điểm</h3><QuickCheck {...unit.warmup} /></section>
    <section><h3><Art of="✏️" />Get it right! · Chọn cách viết đúng</h3>
      <QuickCheck prompt={prompt} choices={[first, second]} tip={tip} /></section>
    <section><h3><Art of="💡" />Exam tips · {unit.skill} {unit.num}</h3>
      <ul lang="en">{source.tips[unit.group].map(tip => <li key={tip}>{tip}</li>)}</ul></section>
  </>
  return (
    <Modal wide title={'Khởi động · ' + unit.name} close={close}>
      {narrow ? <Paged className="warmup" col={20}>{sections}</Paged> : <div className="warmup">{sections}</div>}
    </Modal>
  )
}
