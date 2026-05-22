import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Credit from '../components/Credit'
import './HomePage.css'

type Gender = 'male' | 'female'

export default function HomePage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [gender, setGender] = useState<Gender | ''>('')
  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('من فضلك أدخل الاسم')
      return
    }
    if (!gender) {
      setError('من فضلك اختر النوع')
      return
    }
    const title = gender === 'male' ? 'أخويا' : 'أختي'
    const payload = {
      name: trimmed,
      gender,
      title,
      savedAt: new Date().toISOString(),
    }
    localStorage.setItem('eidUser', JSON.stringify(payload))
    navigate('/congrats')
  }

  return (
    <div className="home-page" dir="rtl">
      <div className="home-overlay" />
      <div className="home-sparkles" aria-hidden="true">
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
        <span>✧</span>
      </div>

      <form className="home-card" onSubmit={handleSubmit}>
        <div className="home-header">
          <span className="moon" aria-hidden="true">🌙</span>
          <h1>عيد سعيد</h1>
          <p className="subtitle">اكتب بياناتك واستلم معايدتك الخاصة</p>
        </div>

        <label className="field">
          <span>الاسم</span>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setError('')
            }}
            placeholder="اكتب اسمك هنا"
            autoFocus
          />
        </label>

        <div className="field">
          <span>النوع</span>
          <div className="type-options">
            <button
              type="button"
              className={`type-option ${gender === 'male' ? 'active' : ''}`}
              onClick={() => {
                setGender('male')
                setError('')
              }}
            >
              <span className="type-emoji">🤵</span>
              <span className="type-label">أخ</span>
            </button>
            <button
              type="button"
              className={`type-option ${gender === 'female' ? 'active' : ''}`}
              onClick={() => {
                setGender('female')
                setError('')
              }}
            >
              <span className="type-emoji">👰</span>
              <span className="type-label">أخت</span>
            </button>
          </div>
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="submit-btn">
          استلم المعايدة
          <span aria-hidden="true">←</span>
        </button>
      </form>

      <Credit />
    </div>
  )
}
