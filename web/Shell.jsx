import React, { useEffect, useRef, useState } from 'react'
import {
  Bell, BookA, BookOpen, ChartNoAxesColumn, ClipboardCheck, GraduationCap, Layers3, LogIn, LogOut,
  NotebookPen, ShieldCheck, UserRound,
} from 'lucide-react'
import { levelOf, levels } from '../data/levels'
import { closed, date, pages } from './common'
import { LearnerCard, displayName } from './Learner'

const navigation = [
  ['grammar', 'Ngữ pháp', BookOpen],
  ['booster', 'Exam Booster', Layers3, 'Booster'],
  ['vocabulary', 'Từ vựng', BookA],
  ['practice', 'Luyện đề', NotebookPen],
  ['homework', 'Homework', ClipboardCheck],
  ['progress', 'Tiến độ', ChartNoAxesColumn],
]

function LevelSwitch({ level, change }) {
  return (
    <div className="levels" role="group" aria-label="Cấp độ">
      {Object.entries(levels).map(([id, { cefr, exam }]) => (
        <button key={id} title={exam + ' · ' + cefr} aria-pressed={id === level} onClick={() => change(id)}>
          <b>{id}</b><small>{cefr}</small>
        </button>
      ))}
    </div>
  )
}

export default function Shell({ page, go, state, level, setLevel, stats, account, logout, changeLearner, children }) {
  const [menu, setMenu] = useState('')
  const area = useRef()
  const { user, activities, attempts } = state
  const admin = user.role === 'admin'
  // News of both levels. A click opens the right one.
  const news = [
    ...activities
      .filter((a) => !admin && a.kind === 'homework' && !closed(a, state.now) &&
        !attempts.some((x) => x.activity === a.id && x.finished))
      .map((a) => [a, 'homework', a.deadline ? 'Hạn nộp ' + date(a.deadline) : a.minutes + ' phút']),
    ...attempts.filter((a) => a.feedback).map((a) => [a, 'progress', 'Có nhận xét của giáo viên']),
  ]
  useEffect(() => {
    const hide = (e) => {
      if (!area.current?.contains(e.target)) setMenu('')
    }
    document.addEventListener('pointerdown', hide)
    return () => document.removeEventListener('pointerdown', hide)
  }, [])
  function action(fn) {
    setMenu('')
    fn()
  }
  const name = displayName(user)
  return (
    <div className="shell">
      <header className="side">
        <button className="brand" onClick={() => go('grammar')} aria-label={level + ' Builder'}>
          <BookOpen size={24} strokeWidth={2.6} /><span>{level} <b>Builder</b></span>
        </button>
        <LevelSwitch {...{ level }} change={setLevel} />
        <nav aria-label="Mục học">
          {navigation.map(([id, label, Icon, short]) => (
            <button key={id} aria-label={label} aria-current={page === id ? 'page' : undefined} onClick={() => go(id)}>
              <Icon size={21} /><span data-short={short || label}>{label}</span>
            </button>
          ))}
        </nav>
        {!admin && <LearnerCard {...{ user, stats }} change={changeLearner} manage={() => account('learner')}
          details={() => go('progress')} />}
        <div className="side-tools" ref={area}>
          <button aria-label="Thông báo" title="Thông báo" className="icon bell" onClick={() => setMenu(menu === 'news' ? '' : 'news')}>
            <Bell size={21} />{news.length > 0 && <i>{news.length}</i>}
          </button>
          <button className="user" aria-label="Tài khoản"
            onClick={() => (pages ? account('learner') : setMenu(menu === 'user' ? '' : 'user'))}>
            <img src={pages ? './site/avatar.webp' : '/avatar.webp'} alt="" /><span>{name || 'Nhập tên'}</span>
          </button>
          {menu === 'user' && (
            <div className="pop panel">
              <strong>{name || 'Tự học'}</strong>
              <small>{user.login || 'Tài khoản trên thiết bị này'}</small>
              {!admin && <button onClick={() => action(() => account('learner'))}><UserRound />Hồ sơ học tập</button>}
              {user.role === 'guest' && <>
                <button onClick={() => action(() => account('register'))}><GraduationCap />Tạo tài khoản</button>
                <button onClick={() => action(() => account('login'))}><LogIn />Đăng nhập</button>
              </>}
              <button onClick={() => action(() => (admin ? go('admin') : account('admin')))}><ShieldCheck />Quản trị giáo viên</button>
              {user.role !== 'guest' && <button onClick={() => action(logout)}><LogOut />Đăng xuất</button>}
            </div>
          )}
          {menu === 'news' && (
            <div className="pop panel">
              <strong>Thông báo</strong>
              {!news.length && <p>Chưa có thông báo mới.</p>}
              {news.slice(0, 5).map(([a, target, sub], i) => (
                <button key={i} className="news" onClick={() => action(() => go(target, levelOf(a)))}>
                  {a.title}<small>{levelOf(a)} · {sub}</small></button>
              ))}
              {news.length > 5 && <small>và {news.length - 5} thông báo khác</small>}
            </div>
          )}
        </div>
      </header>
      <main className="screen" key={user.id + level + page}>{children}</main>
    </div>
  )
}

export function Head({ title, meta = [], children }) {
  return (
    <div className="screen-head">
      <div><h1>{title}</h1>{!!meta.length && <p>{meta.map((x, i) => <span key={i}>{x}</span>)}</p>}</div>
      {children}
    </div>
  )
}

export function Filter({ label, value, options, change }) {
  return (
    <label className="filter">
      <span>{label}</span>
      <select aria-label={label} value={value} onChange={(e) => change(e.target.value)}>
        {options.map(([id, text]) => <option key={id} value={id}>{text}</option>)}
      </select>
    </label>
  )
}
