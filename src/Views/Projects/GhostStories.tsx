import { useState, useEffect } from 'react'
import headerStyles from '../../components/Header.module.css'
import projectStyles from './Projects.module.css'

const TRACK_NAMES: Record<string, string> = {
  'gs-1': 'Always in My Head',
  'gs-2': 'Magic',
  'gs-3': 'O',
  'gs-4': 'True Love',
  'gs-5': 'Midnight',
  'gs-6': 'Ink',
  'gs-7': 'Oceans',
  'gs-8': 'A Sky Full of Stars',
  'gs-9': "Another's Arms",
}

const GhostStories: React.FC = () => {
  const [typedTitle, setTypedTitle] = useState('')
  const [hoveredImg, setHoveredImg] = useState<string | null>(null)
  const suffix = 'Stories'

  useEffect(() => {
    document.body.classList.add('ghost-stories-page')
    return () => document.body.classList.remove('ghost-stories-page')
  }, [])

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
      <style>{`
        @keyframes gsBgFadeIn { from { background-color: #000309; } to { background-color: #0A101A; } }
        body.ghost-stories-page { animation: gsBgFadeIn 1.2s ease forwards; }
        body.ghost-stories-page nav { animation: gsBgFadeIn 1.2s ease forwards; }
      `}</style>
      {/* Title section */}
      <section style={{
        height: '100vh',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        overflow: 'hidden',
        paddingBottom: '10vh',
      }}>
        <img src="/assets/gs-artwork.png" alt="" style={{
          width: 520, height: 520, objectFit: 'cover',
          borderRadius: 8, zIndex: 1,
        }} />
        <h1 className={headerStyles.headerTitle} style={{ fontSize: 48, margin: 0, marginTop: 24, position: 'relative', zIndex: 1 }}>
          Ghost{' '}
          <span className={headerStyles.typedSuffix}>{typedTitle}</span>
          <span style={{ opacity: 0 }}>{suffix.slice(typedTitle.length)}</span>
        </h1>
        <p style={{
          fontFamily: '"IBM Plex Mono", monospace',
          fontSize: 16,
          fontWeight: 400,
          color: '#ffffff',
          margin: 0,
          letterSpacing: '0.02em',
          position: 'relative', zIndex: 1,
        }}>
          Artwork inspired by the Coldplay Album.
        </p>
      </section>

      {/* Text slide */}
      <div className={projectStyles.projectSlide} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className={projectStyles.contentcontainer}>
          <div className={projectStyles.largetext}>
            As one of the greatest concept albums with a deep personal connection, I felt the need to associate images to sounds heard through out the album - tokens that signify what those sounds translate to in my head. So, for each of the songs on the album's tracklist, I drew a piece that was inspired by it.
          </div>
        </div>
      </div>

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
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(3, 1fr)',
          gap: 16,
          width: '100%',
          aspectRatio: '3 / 3',
        }}>
          {['gs-3', 'gs-6', 'gs-9', 'gs-8', 'gs-1', 'gs-7', 'gs-2', 'gs-5', 'gs-4'].map(name => (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <img
                src={`/assets/${name}.png`}
                style={{ width: '60%', height: '60%', objectFit: 'contain', display: 'block', transition: 'transform 0.3s ease' }}
                alt=""
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.25)'; setHoveredImg(name) }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; setHoveredImg(null) }}
              />
              <span style={{
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: 11,
                color: '#ffffff',
                letterSpacing: '0.05em',
                opacity: hoveredImg === name ? 1 : 0,
                transition: 'opacity 0.2s ease',
                pointerEvents: 'none',
              }}>{TRACK_NAMES[name]}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default GhostStories
