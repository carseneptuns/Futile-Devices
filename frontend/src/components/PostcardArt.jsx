import Img from './Img'

export const POSTCARD_W = 1000
export const POSTCARD_H = 680

function formatDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

// The postcard artwork itself, drawn at a fixed 1000x680 so it exports identically everywhere.
export default function PostcardArt({ image, name, date, message }) {
  const len = message.length
  const size = len > 260 ? 21 : len > 170 ? 25 : len > 90 ? 29 : 34

  return (
    <div
      style={{
        width: POSTCARD_W, height: POSTCARD_H, position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(135deg,#F6EDDA 0%,#EBDCBD 100%)', color: '#2A211B',
      }}
    >
      {/* Photo with a white print border */}
      <div
        style={{
          position: 'absolute', left: 36, top: 40, width: 470, height: 600,
          background: '#FBF6EA', padding: 14, boxShadow: '0 14px 30px rgba(42,33,27,0.35)',
          transform: 'rotate(-1.4deg)',
        }}
      >
        {image ? (
          <Img src={image} alt="" loading="eager" crossOrigin="anonymous" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#E8D9BC', fontFamily: 'Jost', letterSpacing: '0.3em', fontSize: 14, color: '#8a7a64' }}>
            CHOOSE A PHOTO
          </div>
        )}
      </div>

      {/* Message side */}
      <div style={{ position: 'absolute', left: 540, top: 40, right: 70, bottom: 40 }}>
        <div style={{ fontFamily: 'Special Elite', fontSize: 15, letterSpacing: '0.35em', color: '#B4573A' }}>
          POSTCARD · ITALIA
        </div>

        {/* Stamp + postmark */}
        <div style={{ position: 'absolute', right: 0, top: 0, width: 96, height: 116, border: '2px dashed #B4573A', padding: 8, background: '#F3E9D6' }}>
          <div style={{ width: '100%', height: '100%', background: 'linear-gradient(160deg,#F0C3A0,#E7A66B 55%,#B4573A)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 38, height: 38, borderRadius: '50%', border: '2px solid #F3E9D6' }} />
          </div>
        </div>
        <svg width="120" height="120" viewBox="0 0 120 120" style={{ position: 'absolute', right: 70, top: 20, opacity: 0.55 }}>
          <circle cx="60" cy="60" r="52" fill="none" stroke="#2A211B" strokeWidth="2" />
          <circle cx="60" cy="60" r="40" fill="none" stroke="#2A211B" strokeWidth="1" />
          <text x="60" y="56" textAnchor="middle" fontSize="11" fontFamily="Special Elite" fill="#2A211B">LOMBARDIA</text>
          <text x="60" y="72" textAnchor="middle" fontSize="9" fontFamily="Special Elite" fill="#2A211B">ESTATE</text>
        </svg>

        <div
          style={{
            marginTop: 150, fontFamily: 'Cormorant Garamond', fontStyle: 'italic', fontWeight: 400,
            fontSize: size, lineHeight: 1.3, height: 300, overflow: 'hidden', whiteSpace: 'pre-wrap', wordBreak: 'break-word',
          }}
        >
          {message || 'Your short story goes here…'}
        </div>

        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, borderTop: '1.5px solid rgba(42,33,27,0.35)', paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
          <div>
            <div style={{ fontFamily: 'Jost', fontSize: 11, letterSpacing: '0.3em', color: '#8a7a64' }}>FROM</div>
            <div style={{ fontFamily: 'Cormorant Garamond', fontSize: 32, fontStyle: 'italic', lineHeight: 1.1, maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {name || 'Your name'}
            </div>
          </div>
          <div style={{ fontFamily: 'Special Elite', fontSize: 16, color: '#6B6B3F', textAlign: 'right' }}>{formatDate(date)}</div>
        </div>
      </div>

      {/* Watermark, right edge */}
      <div
        style={{
          position: 'absolute', right: 18, top: 0, bottom: 0, width: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <span
          style={{
            writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontFamily: 'Jost', fontSize: 13,
            letterSpacing: '0.4em', textTransform: 'uppercase', color: 'rgba(42,33,27,0.55)', whiteSpace: 'nowrap',
          }}
        >
          Call Me by Your Name
        </span>
      </div>
    </div>
  )
}
