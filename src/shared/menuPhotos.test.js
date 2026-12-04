import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dishPhoto } from './menuPhotos.js'
import { menuPhotos } from './menuPhotos.js'
import { menu } from '../data/menu.js'
import { existsSync } from 'node:fs'

test('combo photos fill missing saved images and preserve admin replacements', () => {
  for (const name of ['Combo bò cuốn', 'Combo bò nướng 1', 'Combo bò nướng 2']) {
    const photo = dishPhoto({ name, img: '' })
    assert.equal(photo.src, '/images/thuc-don/trang-10.webp')
    assert.ok(photo.viewBox)
  }
  assert.deepEqual(dishPhoto({ name: 'Combo bò cuốn', img: '/custom.webp' }), { src: '/custom.webp' })
  assert.equal(dishPhoto({ name: 'Món chưa có ảnh', img: '' }), undefined)
  assert.equal(dishPhoto({ name: 'Bò tơ xông hơi', img: '/images/mon/xong-hoi.webp' }).src, '/images/google-maps/bo-to-xong-hoi.jpg')
  assert.deepEqual(dishPhoto({ name: 'Bò tơ xông hơi', img: '/custom.webp' }), { src: '/custom.webp' })
})

test('every photo matches a real dish and an existing local asset', () => {
  const names = new Set(menu.flatMap(group => group.items.map(item => item.name)))
  for (const [name, photo] of Object.entries(menuPhotos)) {
    assert.ok(names.has(name), `Tên món không khớp: ${name}`)
    assert.ok(existsSync(new URL(`../../public${photo.src}`, import.meta.url)), `Thiếu ảnh: ${photo.src}`)
  }
})
