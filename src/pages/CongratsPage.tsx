import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { femaleGreetings, maleGreetings } from '../data'
import Credit from '../components/Credit'
import './CongratsPage.css'

type Gender = 'male' | 'female'

type StoredUser = {
  name: string
  gender: Gender
  title: string
  savedAt: string
}

export default function CongratsPage() {
  const navigate = useNavigate()
  const [user, setUser] = useState<StoredUser | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem('eidUser')
    if (!raw) {
      navigate('/', { replace: true })
      return
    }
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(JSON.parse(raw) as StoredUser)
    } catch {
      navigate('/', { replace: true })
    }
  }, [navigate])

  const greeting = useMemo(() => {
    if (!user) return ''
    const pool = user.gender === 'male' ? maleGreetings : femaleGreetings
    // eslint-disable-next-line react-hooks/purity
    return pool[Math.floor(Math.random() * pool.length)]
  }, [user])

  if (!user) return null

  return (
    <div className="congrats-page" dir="rtl">
      <div className="congrats-overlay" />

      <div className="stars" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className={`star s${(i % 6) + 1}`}>
            ✦
          </span>
        ))}
      </div>

      <div className="congrats-card">
        <div className="crescent" aria-hidden="true">🌙</div>

        <p className="eyebrow">عيد أضحى مبارك</p>

        <h1 className="greeting-name">
          <span className="title-text">{user.title}</span>
          <span className="name-text">{user.name}</span>
        </h1>

        <div className="divider" aria-hidden="true">
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
        </div>

        <p className="greeting-text">{greeting}</p>

        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className={`piece p${(i % 4) + 1}`} />
          ))}
        </div>

        <button
          type="button"
          className="back-btn"
          onClick={() => {
            localStorage.removeItem('eidUser')
            navigate('/')
          }}
        >
          ابدأ من جديد
        </button>
      </div>

      <Credit />
    </div>
  )
}
