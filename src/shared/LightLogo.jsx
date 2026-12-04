// Logo nền sáng khách cung cấp; viewBox bỏ khoảng trong suốt quanh file gốc.
export default function LightLogo({ className = '', label = 'Bò Thư Giãn' }) {
  return (
    <svg className={`light-logo ${className}`} viewBox="565 390 815 725" role="img" aria-label={label}>
      <image href="/images/logo-light.png" width="2048" height="1600" />
    </svg>
  )
}
