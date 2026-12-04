import { useEffect } from 'react'
import { ScrollTrigger, staticMode, introDone, lenis } from './lib/motion.js'
import Intro from './components/Intro.jsx'
import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Story from './components/Story.jsx'
import Signature from './components/Signature.jsx'
import NemChua from './components/NemChua.jsx'
import Space from './components/Space.jsx'
import Menu from './components/Menu.jsx'
import Booking from './components/Booking.jsx'
import Offers from './components/Offers.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // Tính lại vị trí các đoạn ghim khi font/ảnh tải xong (chiều cao trang thay đổi)
  useEffect(() => {
    // Chế độ chụp: tải hết ảnh ngay, không chờ cuộn tới
    if (staticMode) document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = 'eager'))
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    // Cross-page booking links must land on the form after React/intro/pinned layout is ready.
    let mounted = true
    const openBookingForm = () => {
      if (!mounted || location.hash !== '#dat-ban-form') return
      refresh()
      requestAnimationFrame(() => {
        if (!mounted) return
        const form = document.getElementById('dat-ban-form')
        if (!form) return
        if (lenis) lenis.scrollTo(form, { offset: -96, immediate: true, force: true })
        else form?.scrollIntoView({ block: 'start' })
        form.querySelector('input')?.focus({ preventScroll: true })
      })
    }
    openBookingForm()
    Promise.all([introDone, document.fonts?.ready]).then(openBookingForm)
    const loaded = () => { refresh(); openBookingForm() }
    window.addEventListener('load', loaded)
    window.addEventListener('hashchange', openBookingForm)
    return () => { mounted = false; window.removeEventListener('load', loaded); window.removeEventListener('hashchange', openBookingForm) }
  }, [])

  return (
    <>
      <Intro />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Signature />
        <NemChua />
        <Space />
        <Menu />
        <Offers />
        <Booking />
      </main>
      <Footer />
    </>
  )
}
