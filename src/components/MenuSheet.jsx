import { dishPhoto } from '../shared/menuPhotos.js'
import { formatPrice } from '../data/menu.js'
import './MenuSheet.css'

export default function MenuSheet({ name, items, dark = false, compact = false }) {
  return <div className={`menu-sheet${dark ? ' menu-sheet--dark' : ''}${compact ? ' menu-sheet--compact' : ''}`}>
    <header className="menu-sheet-head">
      <img src="/images/logo.webp" alt="Bò Thư Giãn" width="100" height="100" loading="lazy" />
      <div><p>Các món</p><h2>{name}</h2></div>
    </header>
    <ul className="menu-sheet-list">
      {items.map(item => {
        const photo = dishPhoto(item)
        return <li className={`menu-sheet-dish${photo ? '' : ' menu-sheet-dish--text'}`} key={item.id || item.name}>
          {photo && <div className="menu-sheet-photo">
            {photo.viewBox ? <svg viewBox={photo.viewBox} role="img" aria-label={item.name} preserveAspectRatio="xMidYMid slice"><image href={photo.src} width={photo.width || 1100} height={photo.height || 1557} /></svg>
              : <img src={photo.src} alt={item.name} loading="lazy" style={{ objectFit: photo.fit || 'cover' }} />}
            {photo.caption && <small>{photo.caption}</small>}
          </div>}
          <div className="menu-sheet-description">
            {item.tag && <span className="menu-sheet-tag">{item.tag}</span>}
            <h3>{item.name}</h3>
            {item.note && <p>{item.note}</p>}
            <b className="menu-sheet-price num">{formatPrice(item.price)}<span>đ{item.unit || ''}</span></b>
          </div>
        </li>
      })}
    </ul>
    <footer className="menu-sheet-footer"><span>Bò tơ tươi · Ngồi lại thư giãn</span><img src="/images/mascot/bung-mon.webp" alt="" width="395" height="520" loading="lazy" /></footer>
  </div>
}
