import { brand } from '../data/brand.js'
import './FacebookLink.css'

export default function FacebookLink() {
  return <a className="facebook-float" href={brand.facebook} target="_blank" rel="noreferrer" aria-label="Facebook Bò Thư Giãn (mở tab mới)">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-9h3l.5-3.5h-3.5V7.25c0-1 .3-1.75 1.8-1.75H17V2.35C16.7 2.3 15.6 2.2 14.4 2.2c-2.6 0-4.4 1.6-4.4 4.6V9.5H7V13h3v9z" /></svg>
    <span>Facebook</span>
  </a>
}
