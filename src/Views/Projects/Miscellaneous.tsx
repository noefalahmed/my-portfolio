import { useState, useEffect } from 'react'
import headerStyles from '../../components/Header.module.css'

const COLLAGE_ITEMS: { col: string; row: string; label: string; video?: string; image?: string; scale?: number; offsetX?: number }[] = [
  { col: '1',     row: '1 / 3', label: 'A', image: '/assets/misc-a.png' },
  { col: '2',     row: '1',     label: 'B', image: '/assets/misc-b.jpg' },
  { col: '3 / 5', row: '1 / 3', label: 'C', image: '/assets/misc-c.png' },
  { col: '2',     row: '2',     label: 'D', image: '/assets/misc-d.png' },
  { col: '1 / 3', row: '3',     label: 'E', video: '/assets/misc-e.mov', scale: 1.2, offsetX: -8 },
  { col: '3',     row: '3',     label: 'F', image: '/assets/misc-f.png' },
  { col: '4',     row: '3',     label: 'G', image: '/assets/misc-g.png' },
  { col: '1 / 3', row: '4',     label: 'H', video: '/assets/misc-h.mp4' },
  { col: '3',     row: '4',     label: 'I', video: '/assets/misc-i.mp4' },
  { col: '4',     row: '4',     label: 'J', image: '/assets/misc-j.png' },
]

const Miscellaneous: React.FC = () => {
  const [typedTitle, setTypedTitle] = useState('')
  const suffix = 'Works'

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      i++
      setTypedTitle(suffix.slice(0, i))
      if (i >= suffix.length) clearInterval(interval)
    }, 45)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{ minHeight: '100vh', color: '#fff' }}>
      {/* Title section */}
      <section style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <h1 className={headerStyles.headerTitle} style={{ fontSize: 48 }}>
          Miscellaneous{' '}
          <span className={headerStyles.typedSuffix}>{typedTitle}</span>
          <span style={{ opacity: 0 }}>{suffix.slice(typedTitle.length)}</span>
        </h1>
      </section>

      {/* Collage section */}
      <section style={{
        padding: '48px',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridTemplateRows: 'repeat(4, 1fr)',
          gap: 12,
          width: '100%',
          aspectRatio: '4 / 4',
        }}>
          {COLLAGE_ITEMS.map(({ col, row, label, video, image, scale, offsetX }) => {
            const transform = [scale && `scale(${scale})`, offsetX && `translateX(${offsetX}%)`].filter(Boolean).join(' ') || undefined
            return (
              <div key={label} style={{
                gridColumn: col, gridRow: row,
                background: '#111214', overflow: 'hidden',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {video
                  ? <video src={video} autoPlay muted loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform }} />
                  : image
                  ? <img src={image} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform }} />
                  : <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: 13, color: '#444', letterSpacing: '0.05em' }}>{label}</span>
                }
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Miscellaneous
