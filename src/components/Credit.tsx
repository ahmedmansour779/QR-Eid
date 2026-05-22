import './Credit.css'

export default function Credit() {
  return (
    <footer className="credit" dir="rtl">
      <span className="credit-text">
        تم التصميم بواسطة{' '}
        <a
          className="credit-link"
          href="https://www.facebook.com/ahmedmansour2002"
          target="_blank"
          rel="noopener noreferrer"
        >
          أحمد منصور
        </a>
        <span className="credit-sep">&amp;&amp;</span>
        <a
          className="credit-link"
          href="https://www.facebook.com/shababNag3Aldar"
          target="_blank"
          rel="noopener noreferrer"
        >
          شباب نجع الدار
        </a>
      </span>
    </footer>
  )
}
