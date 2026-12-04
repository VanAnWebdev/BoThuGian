import { useRef } from 'react'
import { gsap, useGSAP, reduced } from '../lib/motion.js'
import { menu } from '../data/menu.js'
import { seedMenu } from '../shared/menuData.js'
import MenuSheet from './MenuSheet.jsx'
import { Btn } from './ui.jsx'
import './Menu.css'

const dishes = menu.filter((g) => g.id !== 'do-uong').reduce((n, g) => n + g.items.length, 0)
// Bốn trang menu in làm "mặt tiền" cho trang thực đơn
const allItems = seedMenu()
const covers = ['khai-vi', 'goi', 'chien-xao', 'ham-um'].map(id => ({ ...menu.find(g => g.id === id), items: allItems.filter(it => it.cat === id).slice(0, 4) }))

// Trang chủ chỉ giới thiệu; thực đơn đầy đủ nằm ở trang riêng /thuc-don/
export default function Menu() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reduced) return
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%' } })
        .from('.mt-text > *', { y: 36, autoAlpha: 0, stagger: 0.08, duration: 0.9, ease: 'power3.out' })
        .from('.mt-page', { y: 120, rotate: (i) => [-8, 6, -4, 8][i], autoAlpha: 0, stagger: 0.1, duration: 1.1, ease: 'power4.out' }, 0.1)
        .from('.mt-mascot', { y: 60, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.6)' }, 0.5)
    },
    { scope: root },
  )

  return (
    <section id="thuc-don" className="mt" ref={root} aria-labelledby="mt-title">
      <div className="mt-inner wrap">
        <div className="mt-text">
          <h2 id="mt-title">Hơn {Math.floor(dishes / 10) * 10} món bò tươi</h2>
          <p className="lead">
            Khai vị, gỏi, hấp, nướng, sườn bò, chiên xào, um, bò nhúng, lẩu, cơm, đồ uống. Xem đầy đủ món và giá ở trang thực đơn.
          </p>
          <ul className="mt-cats">
            {menu.map((g) => <li key={g.id}><a href={`/thuc-don/#${g.id}`}>{g.name}</a></li>)}
          </ul>
          <Btn href="/thuc-don/" data-cursor="Xem">Xem toàn bộ thực đơn</Btn>
          <img className="mt-mascot" src="/images/mascot/viet-mon.webp" alt="" width="349" height="520" loading="lazy" />
        </div>
        <a className="mt-pages" href="/thuc-don/" aria-label="Mở trang thực đơn" data-cursor="Xem menu">
          {covers.map((g, i) => (
            <div key={g.id} className="mt-page"><MenuSheet name={g.name} items={g.items} dark={i % 2 === 1} compact /></div>
          ))}
        </a>
      </div>
    </section>
  )
}
