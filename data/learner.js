export function learnerName(value) {
  const name = typeof value === 'string' ? value.normalize('NFC').trim().replace(/\s+/g, ' ') : ''
  if (!name || name.length > 60 || !/[\p{L}\p{N}]/u.test(name)) {
    throw new Error('Nhập tên có chữ hoặc số, tối đa 60 ký tự.')
  }
  return name
}
