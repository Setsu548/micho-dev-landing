'use client'

import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const PlayIcon = () => (
  <svg viewBox="0 0 32 32" width={24} height={24} fill="currentColor" aria-hidden="true">
    <path d="M5.92 24.096q0 1.088 0.928 1.728 0.512 0.288 1.088 0.288 0.448 0 0.896-0.224l16.16-8.064q0.48-0.256 0.8-0.736t0.288-1.088-0.288-1.056-0.8-0.736l-16.16-8.064q-0.448-0.224-0.896-0.224-0.544 0-1.088 0.288-0.928 0.608-0.928 1.728v16.16z" />
  </svg>
)

const PauseIcon = () => (
  <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M20 5L20 19C20 20.6569 18.6569 22 17 22L16 22C14.3431 22 13 20.6569 13 19L13 5C13 3.34314 14.3431 2 16 2L17 2C18.6569 2 20 3.34315 20 5Z" />
    <path fillRule="evenodd" clipRule="evenodd" d="M8 2C9.65685 2 11 3.34315 11 5L11 19C11 20.6569 9.65685 22 8 22L7 22C5.34315 22 4 20.6569 4 19L4 5C4 3.34314 5.34315 2 7 2L8 2Z" />
  </svg>
)

export default function AudioPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.volume = 0.6

    // Browsers block programmatic unmuting after muted autoplay — setPlaying(true)
    // before actual audio output misleads the user into thinking it's playing.
    // Strategy: play muted immediately (always allowed), then unmute on first
    // user interaction, which counts as a gesture and unblocks audio output.
    const startAudio = () => {
      video.muted = false
      setPlaying(true)
    }

    video.muted = true
    video.play()
      .then(() => {
        // Video is running muted. Unmute + show playing state on first interaction.
        document.addEventListener('click', startAudio, { once: true })
        document.addEventListener('scroll', startAudio, { once: true })
        document.addEventListener('touchstart', startAudio, { once: true })
      })
      .catch(() => {
        // Muted play also failed — try full play on interaction.
        video.muted = false
        const fallback = () => {
          video.play().then(() => setPlaying(true)).catch(() => {})
        }
        document.addEventListener('click', fallback, { once: true })
        document.addEventListener('scroll', fallback, { once: true })
        document.addEventListener('touchstart', fallback, { once: true })
      })
  }, [])

  const toggle = () => {
    if (!videoRef.current) return
    if (playing) {
      videoRef.current.pause()
    } else {
      videoRef.current.play()
    }
    setPlaying(!playing)
  }

  return (
    <div>
      {/* video element with audio-only src — muted video autoplay bypasses browser MEI policy */}
      <video ref={videoRef} src="/assets/SyncLab Music - Inspiration Music.mp3" loop playsInline style={{ display: 'none' }} />

      <div className="relative flex items-center justify-center">
        {/* Pulse ring — only rendered when playing */}
        {playing && (
          <motion.div
            className="absolute -inset-2 rounded-full border border-accent/30"
            animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeOut' }}
            aria-hidden="true"
          />
        )}

        <motion.button
          onClick={toggle}
          aria-label={playing ? 'Pause ambient audio' : 'Play ambient audio'}
          className="relative text-on-surface hover:text-accent transition-colors duration-200 focus-visible:outline-none"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85, rotate: playing ? -15 : 15 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <motion.span
            key={playing ? 'pause' : 'play'}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </motion.span>
        </motion.button>
      </div>
    </div>
  )
}
