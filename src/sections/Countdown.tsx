import { useEffect, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { wedding } from '../config/wedding.config'
import { remaining } from '../utils/helpers'
import { Reveal } from '../animations/Reveal'
import { Lotus } from '../components/Ornaments'
export function Countdown() {
  const { t } = useLanguage()
  const [time, setTime] = useState(() => remaining(wedding.start))
  useEffect(() => {
    const timer = setInterval(() => setTime(remaining(wedding.start)), 1000)
    return () => clearInterval(timer)
  }, [])
  return (
    <section className="countdown-section">
      <Reveal>
        <p className="eyebrow">{t.countdownEyebrow}</p>
        {time.done ? (
          <>
            <Lotus />
            <h2>{t.married}</h2>
            <p>{t.marriedNote}</p>
            <span className="countdown-date">{t.date}</span>
          </>
        ) : (
          <>
            <h2>{t.countdownHeading}</h2>
            <div className="countdown-grid" role="timer">
              {[t.days, t.hours, t.minutes, t.seconds].map((label, i) => (
                <div key={label}>
                  <strong>{String(time.values[i]).padStart(2, '0')}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </Reveal>
    </section>
  )
}
