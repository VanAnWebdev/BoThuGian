import { useEffect, useRef, useState } from 'react'
import { useMenu, categories } from '../shared/menuData.js'
import { addItem, setQty, qtyOf } from '../shared/logic.js'
import { formatPrice } from '../data/menu.js'
import Stepper from './Stepper.jsx'
import LightLogo from '../shared/LightLogo.jsx'
import { dishPhoto } from '../shared/menuPhotos.js'

export default function MenuView({ cart, setCart, flash }) {
  const items = useMenu()
  const [active, setActive] = useState(categories[0].id)
  const chips = useRef(null)

  // Nhóm đang xem: nhóm cuối cùng có tiêu đề đã qua đỉnh màn hình
  useEffect(() => {
    const onScroll = () => {
      let cur = categories[0].id
      for (const c of categories) {
        const el = document.getElementById(`cat-${c.id}`)
        if (el && el.getBoundingClientRect().top <= 140) cur = c.id
      }
      setActive(cur)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  // Chip của nhóm đang xem luôn nằm trong tầm mắt
  useEffect(() => {
    const nav = chips.current
    const chip = nav?.querySelector(`[data-cat="${active}"]`)
    if (chip) nav.scrollTo({ left: chip.offsetLeft - (nav.clientWidth - chip.clientWidth) / 2, behavior: 'smooth' })
  }, [active])

  const add = (it) => {
    setCart(addItem(cart, it))
    flash(`Đã thêm ${it.name}`)
  }

  return (
    <>
      <nav className="cats" ref={chips} aria-label="Nhóm món">
        {categories.map((c) => (
          <a key={c.id} href={`#cat-${c.id}`} data-cat={c.id} className={c.id === active ? 'is-on' : undefined}
            onClick={(e) => (e.preventDefault(), document.getElementById(`cat-${c.id}`).scrollIntoView({ behavior: 'smooth' }))}>
            {c.name}
          </a>
        ))}
      </nav>

      {categories.map((c) => {
        const list = items.filter((it) => it.cat === c.id)
        if (!list.length) return null
        return (
          <section key={c.id} id={`cat-${c.id}`} className="cat" aria-labelledby={`h-${c.id}`}>
            <h2 id={`h-${c.id}`}>{c.name}</h2>
            <ul>
              {list.map((it) => {
                const q = qtyOf(cart, it.id)
                const photo = dishPhoto(it)
                return (
                  <li key={it.id} className={`dish${it.available ? '' : ' is-out'}`}>
                    <div className={`dish-photo${photo ? '' : ' is-placeholder'}`}>
                      {photo?.viewBox ? <svg viewBox={photo.viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label={it.name}>
                        <image href={photo.src} width={photo.width || 1100} height={photo.height || 1557} />
                      </svg> : photo ? <img src={photo.src} style={{ objectFit: photo.fit || 'cover' }} alt={it.name} width="240" height="180" loading="lazy" />
                        : <><LightLogo label="" /><span>Ảnh món đang cập nhật</span></>}
                      {photo?.caption && <span className="dish-photo-caption">{photo.caption}</span>}
                      {q > 0 && <span className="dish-qty num" aria-label={`Đã chọn ${q}`}>{q}</span>}
                    </div>
                    <div className="dish-info">
                      <h3>{it.name}</h3>
                      {(it.tag || it.note) && (
                        <p>{it.tag && <span className="tag">{it.tag}</span>}{it.tag && it.note && ' · '}{it.note}</p>
                      )}
                    </div>
                    <div className="dish-bottom">
                      <b className="price num">{formatPrice(it.price)}đ{it.unit && <small>{it.unit}</small>}</b>
                      {!it.available ? (
                        <span className="out">Hết món</span>
                      ) : q ? (
                        <Stepper value={q} onChange={(n) => setCart(setQty(cart, it.id, n))} label={it.name} />
                      ) : (
                        <button type="button" className="add" onClick={() => add(it)} aria-label={`Thêm ${it.name}`}>+</button>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </>
  )
}
