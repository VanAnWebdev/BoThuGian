import { useRef } from 'react'
import { gsap, useGSAP, reduced } from '../lib/motion.js'
import { Btn } from './ui.jsx'
import './Offers.css'

// Bổ sung ảnh chương trình do quán cung cấp tại đây.
const offers = []

export default function Offers() {
  const root = useRef(null)
  useGSAP(() => {
    if (reduced) return
    gsap.from('.offers-inner > *', { y: 32, autoAlpha: 0, stagger: .12, duration: .8,
      scrollTrigger: { trigger: root.current, start: 'top 80%' } })
  }, { scope: root })
  return <section id="uu-dai" className="offers wrap" ref={root} aria-labelledby="offers-title">
    <div className="offers-inner">
      <div className="offers-copy">
        <p className="offers-kicker">Có hẹn là có vui</p>
        <h2 id="offers-title">Ưu đãi<br />nhà mình</h2>
        <p className="lead">Thêm một chút niềm vui cho những bữa ăn bên nhau. Các chương trình ưu đãi mới sẽ được quán cập nhật tại đây nhé!</p>
        <Btn href="#dat-ban-form">Hẹn một bữa ngon</Btn>
      </div>
      <div className="offers-banners">
        {offers.length ? offers.map(offer => <figure key={offer.src}><img src={offer.src} alt={offer.alt} loading="lazy" /></figure>) :
          <div className="offers-coming"><span aria-hidden="true">✦</span><p>Ưu đãi mới<br />sắp được bật mí</p><small>Ghé lại xem cùng nhà mình nhé!</small></div>}
      </div>
    </div>
  </section>
}
