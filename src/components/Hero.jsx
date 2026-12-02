import { useRef } from 'react'
import { gsap, useGSAP, introDone, reduced, countUp } from '../lib/motion.js'
import { openStatus } from '../lib/hours.js'
import { brand } from '../data/brand.js'
import { menu } from '../data/menu.js'
import { Btn, Split } from './ui.jsx'
import './Hero.css'

const dishes = menu.filter((g) => g.id !== 'do-uong').reduce((n, g) => n + g.items.length, 0)
// Màn hình dọc dùng bản video cắt dọc cho đỡ mất khung hình
const portrait = typeof matchMedia !== 'undefined' && matchMedia('(max-aspect-ratio: 4/5)').matches

export default function Hero() {
  const root = useRef(null)
  const tvc = useRef(null)
  const status = openStatus()
  const v = brand.video
  const loop = portrait ? v.loopPortrait : v.loop

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      // Cảnh mở màn: chờ intro kéo màn xong mới chạy
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out', duration: 1.1 } })
      tl.from(q('.hero-bg'), { scale: 1.15, duration: 2.2, ease: 'power3.out' })
        .from(q('h1 .w-in'), { yPercent: 115, rotate: 4, stagger: 0.07 }, 0.2)
        .from(q('.hero-lede, .hero-ctas, .hero-stats > div'), { y: 28, autoAlpha: 0, stagger: 0.08, duration: 0.9 }, 0.6)
      q('.hero-stats b').forEach((el) => tl.add(countUp(el), 0.7))
      introDone.then(() => (reduced ? tl.progress(1) : tl.play()))

      // Cuộn khỏi màn đầu: video trôi chậm hơn chữ
      gsap.to(q('.hero-bg'), {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: root },
  )

  return (
    <section id="top" className="hero" ref={root}>
      <div className="hero-bg" aria-hidden="true">
        {/* Giảm chuyển động / ?static: chỉ ảnh bìa, không tự phát */}
        <video src={reduced ? undefined : loop.src} poster={loop.poster} autoPlay={!reduced} muted loop playsInline preload="auto" />
      </div>

      <div className="hero-inner wrap">
        <h1>
          <span className="sr-only">{brand.name}: </span>
          {/* Mỗi vế slogan một dòng; dính hai từ cuối để không ngắt "tử / tế" */}
          {brand.slogan.split(', ').map((line, i, all) => (
            <span className="hero-line" key={line}>
              <Split text={(line + (i < all.length - 1 ? ',' : '')).replace(/ (\S+)$/, ' $1')} />
            </span>
          ))}
        </h1>
        <p className="hero-lede">
          Bò tơ tươi về mỗi ngày, chế biến thành đủ món nướng, xào, hấp, nhúng, lẩu. {brand.street}, {brand.city} ·{' '}
          <span className={status.open ? 'is-open' : undefined}>{status.open ? 'Đang mở cửa' : `Mở ${brand.hours}`}</span>
        </p>
        <div className="hero-ctas">
          <Btn href="#dat-ban" data-cursor="Đặt bàn">Đặt bàn ngay</Btn>
          <Btn href="/thuc-don/" className="btn--light">Xem thực đơn</Btn>
          <button type="button" className="hero-play" data-cursor="Xem"
            onClick={() => (tvc.current.showModal(), tvc.current.querySelector('video').play())}>
            <i aria-hidden="true" />Xem TVC
          </button>
        </div>
        <dl className="hero-stats">
          <div><dt>sao trên Google</dt><dd><b className="num" data-to="4.6" data-dec="1">4,6</b> <i className="star" /></dd></div>
          <div><dt>đánh giá</dt><dd><b className="num" data-to={brand.reviews}>{brand.reviews}</b></dd></div>
          <div><dt>món ăn</dt><dd><b className="num" data-to={dishes}>{dishes}</b></dd></div>
        </dl>
      </div>

      <dialog ref={tvc} className="tvc" aria-label={`Video giới thiệu ${brand.name}`}
        onClose={() => tvc.current.querySelector('video').pause()}
        onClick={(e) => e.target === tvc.current && tvc.current.close()}>
        <video src={v.src} poster={v.poster} controls playsInline preload="none" />
        <button type="button" className="tvc-close" onClick={() => tvc.current.close()} aria-label="Đóng video">×</button>
      </dialog>
    </section>
  )
}
