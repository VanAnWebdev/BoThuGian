import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'lenis/dist/lenis.css'
import '../styles/base.css'
import '../lib/motion.js'
import Cursor from '../components/Cursor.jsx'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import MenuPage from './MenuPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Cursor />
    <Nav page="menu" />
    <MenuPage />
    <Footer home={false} />
  </StrictMode>,
)
