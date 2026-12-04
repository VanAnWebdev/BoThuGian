import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../lib/motion.js'
import { menu } from '../data/menu.js'
import { seedMenu } from '../shared/menuData.js'
import { paginateDishes } from '../data/menuPagination.js'
import { Btn } from '../components/ui.jsx'
import MenuSheet from '../components/MenuSheet.jsx'
import './menu-page.css'

const items = seedMenu()

export default function MenuPage() {
  const root = useRef(null)
  const cats = useRef(null)
  const [active, setActive] = useState(menu[0].id)
  useEffect(() => {
    const pick = () => {
      let cur = menu[0].id
      for (const g of menu) if (document.getElementById(g.id)?.getBoundingClientRect().top <= 180) cur = g.id
      setActive(cur)
    }
    pick()
    addEventListener('scroll', pick, { passive: true })
    return () => removeEventListener('scroll', pick)
  }, [])
  useEffect(() => {
    const el = cats.current?.querySelector(`[href="#${active}"]`)
    el?.parentNode.scrollTo({ left: el.offsetLeft - 40, behavior: reduced ? 'auto' : 'smooth' })
  }, [active])
  useGSAP(() => {
    if (reduced) return
    gsap.from('.mp-hero-text > *', { y: 32, autoAlpha: 0, stagger: .1, duration: .9, ease: 'power3.out' })
    gsap.utils.toArray('.mp-sheets', root.current).forEach(el => {
      gsap.from(el, { y: 40, autoAlpha: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } })
    })
  }, { scope: root })

  return <main className="mp" ref={root}>
    <header className="mp-hero">
      <div className="mp-hero-inner wrap">
        <img className="mp-hero-mascot" src="/images/mascot/bung-mon.webp" alt="" width="395" height="520" fetchPriority="high" />
        <div className="mp-hero-text">
        <h1>Thực đơn</h1>
        <p className="lead">60+ món ngon từ bò tơ, thêm một lý do để ngồi lại bên nhau.</p>
        <p className="mp-price-note">Giá tính bằng đồng, chưa gồm VAT.</p>
        </div>
      </div>
    </header>
    <nav className="mp-cats" aria-label="Nhóm món" ref={cats}>
      <div className="mp-cats-row">{menu.map(g => <a key={g.id} href={`#${g.id}`} aria-current={g.id === active ? 'true' : undefined}>{g.name}</a>)}</div>
    </nav>
    {menu.map((g, index) => {
      const groupItems = items.filter(it => it.cat === g.id)
      const sheets = paginateDishes(groupItems)
      return <section key={g.id} id={g.id} className="mp-group wrap" aria-label={g.name}>
        <div className={`mp-sheets${sheets.length === 1 ? ' mp-sheets--single' : ''}`}>
          {sheets.map((page, n) => <MenuSheet key={n} name={g.name} items={page} dark={(index + n) % 2 === 1} />)}
        </div>
      </section>
    })}
    <section className="mp-cta wrap" aria-labelledby="mp-cta-h">
      <img src="/images/mascot/viet-mon.webp" alt="" width="349" height="520" loading="lazy" />
      <div><h2 id="mp-cta-h">Chọn món xong rồi?</h2><p className="lead">Giữ bàn trước để quán chuẩn bị bò tươi cho bạn.</p><Btn href="/?dat-ban=1#dat-ban-form">Đặt bàn ngay</Btn></div>
    </section>
  </main>
}
