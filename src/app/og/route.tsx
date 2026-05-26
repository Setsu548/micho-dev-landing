import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'

export const runtime = 'edge'

const content: Record<string, { tagline: string; badge: string }> = {
  es: {
    tagline: 'Desarrollo Profesional de Software',
    badge: 'Backend · Go · Microservicios · AWS',
  },
  en: {
    tagline: 'Professional Software Development',
    badge: 'Backend · Go · Microservices · AWS',
  },
}

export async function GET(req: NextRequest) {
  const lang = req.nextUrl.searchParams.get('lang') === 'es' ? 'es' : 'en'
  const { tagline, badge } = content[lang]

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0d1117 0%, #161b22 50%, #0d1117 100%)',
          fontFamily: 'Arial, Helvetica, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Grid pattern overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(55,138,221,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(55,138,221,0.07) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Glow behind logo */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(55,138,221,0.15) 0%, transparent 70%)',
          }}
        />

        {/* Logo: wrapping div so text divs can overlay the SVG */}
        <div style={{ position: 'relative', width: '220px', height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg
            width="220"
            height="220"
            viewBox="0 0 512 512"
            fill="none"
            style={{ filter: 'drop-shadow(0 0 32px rgba(55,138,221,0.8)) drop-shadow(0 0 80px rgba(55,138,221,0.4))' }}
          >
            <path
              d="M120 180L170 130H342L392 180L342 230H170L120 180Z"
              stroke="#378ADD"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <circle cx="138" cy="182" r="7" fill="#e9c349" />
            <circle cx="374" cy="226" r="7" fill="#e9c349" />
          </svg>

          {/* "M•D" centered over the hexagon */}
          <div
            style={{
              position: 'absolute',
              top: '72px',
              left: '0',
              width: '220px',
              display: 'flex',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: '600',
              color: '#378ADD',
              letterSpacing: '2px',
            }}
          >
            M•D
          </div>

          {/* "MICHO-DEV" below the hexagon */}
          <div
            style={{
              position: 'absolute',
              top: '128px',
              left: '0',
              width: '220px',
              display: 'flex',
              justifyContent: 'center',
              fontSize: '15px',
              fontWeight: '500',
              color: '#e2e2e2',
              letterSpacing: '4px',
            }}
          >
            MICHO-DEV
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            marginTop: '24px',
            fontSize: '36px',
            fontWeight: '700',
            color: '#e2e2e2',
            letterSpacing: '-0.5px',
            textAlign: 'center',
          }}
        >
          {tagline}
        </div>

        {/* Badge */}
        <div
          style={{
            marginTop: '20px',
            padding: '10px 28px',
            borderRadius: '999px',
            border: '1px solid rgba(55,138,221,0.4)',
            background: 'rgba(55,138,221,0.1)',
            fontSize: '18px',
            color: '#378ADD',
            letterSpacing: '1px',
          }}
        >
          {badge}
        </div>

        {/* Bottom domain */}
        <div
          style={{
            position: 'absolute',
            bottom: '32px',
            fontSize: '16px',
            color: 'rgba(226,226,226,0.4)',
            letterSpacing: '2px',
          }}
        >
          micho-dev-landing.vercel.app
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
