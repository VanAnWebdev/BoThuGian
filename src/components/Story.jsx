import { useRef } from 'react'
import { gsap, useGSAP, DESKTOP, MOBILE } from '../lib/motion.js'
import './Story.css'

// "Ba chữ vàng" — chữ & ảnh theo góp ý của quán (feeback/Feedback website.docx, mục 3)
const steps = [
  {
    word: 'Tươi',
    // Câu viết lại để không nghe như quán chỉ bán lẩu — cần quán duyệt
    text: 'Bò tơ tươi về mỗi ngày, không trữ đông. Từ đó quán chế biến thành đủ món: nướng, xào, hấp, um, nhúng, lẩu, để mỗi lần ghé bạn lại có món bò mới để thử.',
    img: '/images/anh/bo-tuoi-ro-net.webp', w: 1122, h: 1402, alt: 'Thớt bò tơ thái lát cùng rau nhúng, ảnh minh họa xử lý lại từ ảnh menu của quán',
  },
  {
    word: 'Chill',
    text: 'Có những ngày, điều mình cần chỉ đơn giản là một bữa ăn ngon, một không gian xanh mát và vài người bạn để cùng trò chuyện. Ngồi xuống, gọi vài món bò yêu thích, thưởng thức món ngon và tận hưởng những phút giây thật thoải mái bên nhau.',
    img: '/images/feedback2/gia-dinh.webp', w: 1500, h: 1125, alt: 'Nhóm khách ngồi quây quần ăn uống trong sân vườn của quán',
  },
  {
    word: 'Tâm',
    text: 'Sạch sẽ, an toàn và tử tế. Từng món ăn, từng chén nước chấm độc quyền được chăm chút như nấu cho chính người thân.',
    img: '/images/anh/mam-mon.webp', w: 880, h: 1100, alt: 'Bàn ăn với đĩa bò tơ tái, gỏi và nồi lẩu nóng',
  },
]

export default function Story() {
  const root = useRef(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()

      // Máy tính: ghim section, cuộn để lật qua Tươi → Chill → Tâm
      mm.add(DESKTOP, () => {
        const words = q('.story-word'), descs = q('.story-desc'), figs = q('.story-fig')
        root.current.classList.add('is-pinned')
        gsap.set([words.slice(1), descs.slice(1)], { yPercent: 80, autoAlpha: 0 })
        gsap.set(figs.slice(1), { clipPath: 'inset(100% 0% 0% 0% round 28px)' })
        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: '+=160%',
            pin: true,
            scrub: 1,
            snap: { snapTo: 'labels', duration: { min: 0.3, max: 0.8 }, ease: 'power2.inOut' },
          },
        })
        tl.addLabel('s0')
        for (let i = 1; i < steps.length; i++) {
          tl.to(words[i - 1], { yPercent: -80, autoAlpha: 0 })
            .to(descs[i - 1], { yPercent: -40, autoAlpha: 0 }, '<')
            .to(figs[i], { clipPath: 'inset(0% 0% 0% 0% round 28px)' }, '<')
            .fromTo(figs[i].querySelector('img'), { scale: 1.3 }, { scale: 1 }, '<')
            .to(figs[i - 1], { scale: 0.9, autoAlpha: 0.4 }, '<')
            .to(words[i], { yPercent: 0, autoAlpha: 1 }, '<0.2')
            .to(descs[i], { yPercent: 0, autoAlpha: 1 }, '<0.1')
            .addLabel(`s${i}`)
        }
        tl.fromTo(q('.story-bar i'), { scaleX: 1 / steps.length }, { scaleX: 1, ease: 'none', duration: tl.duration() }, 0)
        return () => root.current?.classList.remove('is-pinned')
      })

      // Điện thoại: không ghim, từng khối hiện dần khi cuộn tới
      mm.add(MOBILE, () => {
        q('.story-step').forEach((step) =>
          gsap.from(step.children, {
            y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: step, start: 'top 80%' },
          }),
        )
      })
    },
    { scope: root },
  )

  return (
    <section id="gioi-thieu" className="story" ref={root}>
      <div className="story-inner wrap">
        <header className="story-head">
          <h2>Ba chữ “vàng” tại Bò Thư Giãn</h2>
          <div className="story-bar" aria-hidden="true"><i /></div>
        </header>
        <div className="story-steps">
          {steps.map((s) => (
            <article className="story-step" key={s.word}>
              <figure className="story-fig">
                {s.viewBox ? <svg viewBox={s.viewBox} role="img" aria-label={s.alt} preserveAspectRatio="xMidYMid slice"><image href={s.img} width={s.w} height={s.h} /></svg> : <img src={s.img} alt={s.alt} width={s.w} height={s.h} loading="lazy" />}
              </figure>
              <h3 className="story-word">{s.word}</h3>
              <p className="story-desc lead">{s.text}</p>
            </article>
          ))}
        </div>
        <img className="story-mascot" src="/images/mascot/like.webp" alt="" width="345" height="520" loading="lazy" />
      </div>
    </section>
  )
}
