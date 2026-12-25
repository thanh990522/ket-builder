import React from 'react'
import { pages } from './common'

// Pictures are stored once in data/art, named by the code points of the emoji they show.
const artFile = (symbol) =>
  [...symbol].map((c) => c.codePointAt(0).toString(16).padStart(4, '0')).join('-') + '.webp'

export function Art({ of, className = '', ...props }) {
  return <img className={'art ' + className} alt="" width="96" height="96" draggable="false"
    src={(pages ? './data/art/' : '/art/') + artFile(of)} {...props} />
}
