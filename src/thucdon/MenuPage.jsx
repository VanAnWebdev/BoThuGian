import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced, lenis } from '../lib/motion.js'
import { menu, formatPrice } from '../data/menu.js'
import { menuPages, pageImg } from '../data/menuPages.js'
import { Btn } from '../components/ui.jsx'
import './menu-page.css'

const dishes = menu.filter((g) => g.id !== 'do-uong').reduce((n, g) => n + g.items.length, 0)

// Trang thực đơn riêng, theo kiểu Tian Long: trang menu in theo nhóm + bảng giá dạng chữ
export default function MenuPage() {
  const root = useRef(null)
  const cats = useRef(null)
  const zoom = useRef(null)
  const [active, setActive] = useState(menu[0].id)
  const [big, setBig] = useState(null)

  // Nhóm đang xem: nhóm cuối cùng có tiêu đề đã qua dưới thanh nhóm món
  useEffect(() => {
    const pick = () => {
      let cur = menu[0].id
      for (const g of menu) if (document.getElementById(g.id)?.getBoundingClientRect().top <= 200) cur = g.id
      setActive(cur)
    }
    pick()
    addEventListener('scroll', pick, { passive: true })
    return () => removeEventListener('scroll', pick)
  }, [])
  // Chip của nhóm đang xem luôn trong tầm mắt
  useEffect(() => {
    const el = cats.current?.querySelector(`[href="#${active}"]`)
    el?.parentNode.scrollTo({ left: el.offsetLeft - 40, behavior: reduced ? 'auto' : 'smooth' })
  }, [active])

  useGSAP(
    () => {
      if (reduced) return
      gsap.from('.mp-hero-text > *', { y: 40, autoAlpha: 0, stagger: 0.1, duration: 1, ease: 'power3.out', delay: 0.2 })
      gsap.from('.mp-hero-mascot', { y: 80, rotate: 8, autoAlpha: 0, duration: 1.1, ease: 'back.out(1.5)', delay: 0.5 })
      gsap.utils.toArray('.mp-group', root.current).forEach((sec) =>
        gsap.from(sec.querySelectorAll('.mp-title, .mp-page'), {
          y: 60, autoAlpha: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sec, start: 'top 80%' },
        }),
      )
    },
    { scope: root },
  )

  const open = (n) => (setBig(n), zoom.current.showModal(), lenis?.stop())

  return (
    <main className="mp" ref={root}>
      <header className="mp-hero">
        <img className="mp-hero-bg" src="/media/tvc-loop.jpg" alt="" width="1600" height="900" fetchPriority="high" />
        <div className="mp-hero-text wrap">
          <h1>Thực đơn</h1>
          <p className="lead">{dishes} món từ bò tơ tươi về trong ngày. Giá tính bằng đồng, chưa gồm VAT.</p>
        </div>
        <img className="mp-hero-mascot" src="/images/mascot/bung-mon.webp" alt="" width="395" height="520" />
      </header>

      <nav className="mp-cats" aria-label="Nhóm món" ref={cats}>
        <div className="mp-cats-row">
          {menu.map((g) => (
            <a key={g.id} href={`#${g.id}`} aria-current={g.id === active ? 'true' : undefined}>{g.name}</a>
          ))}
        </div>
      </nav>

      {menu.map((g) => (
        <section key={g.id} id={g.id} className="mp-group wrap" aria-labelledby={`${g.id}-h`}>
          <h2 id={`${g.id}-h`} className="mp-title">{g.name}</h2>
          <div className={`mp-pages n${menuPages[g.id].length}`}>
            {menuPages[g.id].map((n) => (
              <button key={n} type="button" className="mp-page" onClick={() => open(n)} data-cursor="Phóng to"
                aria-label={`Phóng to trang menu ${g.name}`}>
                <img src={pageImg(n)} alt={`Trang menu ${g.name}`} width="1100" height="1556" loading="lazy" />
              </button>
            ))}
          </div>
          <ul className="mp-list">
            {g.items.map((it, i) => (
              <li key={i}>
                <div>
                  <h3>{it.name}</h3>
                  {(it.tag || it.note) && (
                    <p>{it.tag && <span className="mp-tag">{it.tag}</span>}{it.tag && it.note && ' · '}{it.note}</p>
                  )}
                </div>
                <b className="num">{formatPrice(it.price)}{it.unit}</b>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mp-cta wrap" aria-labelledby="mp-cta-h">
        <img src="/images/mascot/viet-mon.webp" alt="" width="349" height="520" loading="lazy" />
        <div>
          <h2 id="mp-cta-h">Chọn món xong rồi?</h2>
          <p className="lead">Giữ bàn trước để quán chuẩn bị bò tươi cho bạn.</p>
          <Btn href="/#dat-ban" data-cursor="Đặt bàn">Đặt bàn ngay</Btn>
        </div>
      </section>

      <dialog ref={zoom} className="mp-zoom" aria-label="Trang menu phóng to"
        onClose={() => lenis?.start()} onClick={(e) => e.target === zoom.current && zoom.current.close()}>
        {big && <img src={pageImg(big)} alt="Trang menu phóng to" width="1100" height="1556" />}
        <button type="button" className="mp-zoom-close" onClick={() => zoom.current.close()} aria-label="Đóng">×</button>
      </dialog>
    </main>
  )
}
