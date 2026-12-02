import { useRef } from 'react'
import { gsap, useGSAP, reduced } from '../lib/motion.js'
import { menu, formatPrice } from '../data/menu.js'
import { Btn, Split, Sticker } from './ui.jsx'
import './NemChua.css'

const price = menu.flatMap((g) => g.items).find((it) => it.name === 'Nem chua bò tơ').price

// Cách làm theo bài báo Travel+ số 01/2022, tr. 140–141 (khi quán còn tên cũ)
const steps = [
  'Da bò tơ Duy Xuyên làm sạch, hầm kỹ rồi thái sợi mỏng',
  'Trộn thịt bò tươi thái mỏng với riềng, ớt, nước cốt chanh, nước mắm',
  'Gói chặt trong vỏ bắp, phơi nắng 4–5 tiếng cho nem lên men tự nhiên',
]

export default function NemChua() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reduced) return
      const q = gsap.utils.selector(root)
      gsap
        .timeline({ scrollTrigger: { trigger: q('.nem-top')[0], start: 'top 70%' } })
        .from(q('.nem-dish'), { clipPath: 'inset(100% 0% 0% 0% round 28px)', duration: 1.3, ease: 'power4.out' })
        .from(q('.nem-dish img'), { scale: 1.3, duration: 1.6, ease: 'power3.out' }, 0)
        .from(q('.nem-sticker'), { scale: 0, rotate: -60, duration: 0.9, ease: 'back.out(2)' }, 0.5)
        .from(q('.nem-text h3 .w-in'), { yPercent: 115, stagger: 0.06, duration: 1, ease: 'power4.out' }, 0.1)
        .from(q('.nem-text > :not(h3), .nem-steps li'), { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' }, 0.4)
        .from(q('.nem-mascot'), { x: 80, rotate: 12, autoAlpha: 0, duration: 1, ease: 'back.out(1.6)' }, 0.6)
      gsap.from(q('.nem-head > *'), {
        y: 36, autoAlpha: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: q('.nem-head')[0], start: 'top 80%' },
      })

    },
    { scope: root },
  )

  return (
    <section id="nem-chua" className="nem" ref={root} aria-labelledby="nem-title">
      <header className="nem-head wrap">
        <p className="nem-kicker">Món đinh của quán</p>
        <h2 id="nem-title">Đặc sản xứ Quảng</h2>
        <p className="lead">Da bò tơ Duy Xuyên, Quảng Nam, gói trong vỏ bắp, ủ chua tự nhiên theo cách làm của người miền Trung.</p>
      </header>
      <div className="nem-top wrap">
        <figure className="nem-dish" data-cursor="Thử nem!">
          <img src="/images/nem-chua/dia-nem.webp" alt="Nem chua bò tơ gói trong vỏ bắp, bày trên mẹt tre với ớt và chanh" width="1400" height="1553" loading="lazy" />
          <Sticker className="nem-sticker" text={`BEST SELLER • ${formatPrice(price)}Đ • `} />
        </figure>

        <div className="nem-text">
          <h3><Split text="Nem chua bò tơ" /></h3>
          <p className="lead">
            Món khai vị được nhiều khách gọi nhất: giữ trọn vị ngọt của thịt bò tươi, độ dai giòn của da bò tơ, cay nhẹ của ớt
            và thơm nồng của riềng.
          </p>
          <ul className="nem-steps">
            {steps.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <p className="nem-price num">{formatPrice(price)}đ</p>
          <Btn href="#dat-ban" data-cursor="Đặt bàn">Đặt bàn thử nem</Btn>
          <img className="nem-mascot" src="/images/mascot/cam-nem.webp" alt="" width="320" height="520" loading="lazy" />
        </div>
      </div>

    </section>
  )
}
