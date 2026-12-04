import { useRef } from 'react'
import { gsap, useGSAP, reduced } from '../lib/motion.js'
import './Space.css'

const photos = [
  ['san-vuon', 'Một khoảng xanh giữa lòng thành phố'],
  ['ban-be', 'Bạn bè ngồi lại, câu chuyện thêm vui'],
  ['gia-dinh', 'Sum vầy bên gia đình'],
  ['khoang-xanh', 'Góc vườn thoáng đãng, gần gũi thiên nhiên'],
  ['sum-vay', 'Món ngon và những phút giây bên nhau'],
]

export default function Space() {
  const root = useRef(null)
  useGSAP(() => {
    if (reduced) return
    gsap.from('.space-head > *', { y: 36, autoAlpha: 0, stagger: 0.12, duration: 0.9,
      scrollTrigger: { trigger: root.current, start: 'top 75%' } })
    gsap.utils.toArray('.space-photo', root.current).forEach(el => {
      gsap.from(el, { y: 48, autoAlpha: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%' } })
    })
  }, { scope: root })

  return <section id="danh-gia" className="space" ref={root} aria-labelledby="space-title">
    <header className="space-head wrap">
      <p className="space-eyebrow">Ngồi lại bên nhau, thư giãn một chút</p>
      <h2 id="space-title">Một khoảng xanh,<br />trọn phút sum vầy</h2>
      <p className="lead">Giữa nhịp sống hối hả, Bò Thư Giãn là một khoảng xanh bình yên để bạn tạm gác lại những bộn bề thường nhật. Không gian thoáng đãng, gần gũi với thiên nhiên cùng những món bò thơm ngon sẽ là nơi lý tưởng để sum vầy bên gia đình, gặp gỡ bạn bè hay đơn giản là tận hưởng những phút giây ấm áp bên người thân. Bởi đôi khi, thư giãn chỉ đơn giản là được ngồi lại bên nhau, thưởng thức món ngon và chia sẻ những câu chuyện thường ngày.</p>
    </header>
    <div className="space-gallery wrap">
      {photos.map(([file, caption]) => <figure className={`space-photo space-photo--${file}`} key={file}>
        <img src={`/images/feedback2/${file}.webp`} alt={caption} width="1500" height="1000" loading="lazy" />
        <figcaption>{caption}</figcaption>
      </figure>)}
    </div>
    <a className="btn space-book" href="#dat-ban">Hẹn nhau tại Bò Thư Giãn</a>
  </section>
}
