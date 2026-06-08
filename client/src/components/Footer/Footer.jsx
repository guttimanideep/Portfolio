import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <span className="footer-logo"><span></span></span>
        <p className="footer-copy">
          Designed &amp; Built by <strong>Manideep</strong> · {year} ·
        </p>
        <p className="footer-sub"></p>
      </div>
    </footer>
  )
}
