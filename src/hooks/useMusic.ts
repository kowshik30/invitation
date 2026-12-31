import { useEffect, useRef, useState } from 'react'
import { asset, remember, stored } from '../utils/helpers'
import { wedding } from '../config/wedding.config'
export function useMusic() {
  const audio = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [suspended, setSuspended] = useState(false)
  const [error, setError] = useState(false)
  const available = wedding.features.music && Boolean(wedding.media.music)
  useEffect(() => {
    if (!available) return
    const player = new Audio(asset(wedding.media.music))
    player.loop = true
    player.volume = 0.25
    player.preload = 'none'
    audio.current = player
    const fail = () => {
      setError(true)
      setPlaying(false)
    }
    player.addEventListener('error', fail)
    return () => {
      player.pause()
      player.removeEventListener('error', fail)
      player.removeAttribute('src')
      audio.current = null
    }
  }, [available])
  useEffect(() => {
    const player = audio.current
    if (!player) return
    if (playing && !suspended)
      player.play().catch(() => {
        setPlaying(false)
      })
    else player.pause()
  }, [playing, suspended])
  // Start directly inside the gesture handler for browsers with strict audio policies.
  function playFromGesture() {
    const player = audio.current
    if (player && !suspended) {
      void player.play().catch(() => setPlaying(false))
    }
    setPlaying(true)
  }
  function start() {
    if (available && stored('gk-music', 'on') === 'on') playFromGesture()
  }
  function toggle() {
    const next = !playing
    if (next) playFromGesture()
    else {
      audio.current?.pause()
      setPlaying(false)
    }
    remember('gk-music', next ? 'on' : 'off')
  }
  return { available: available && !error, playing, start, toggle, setSuspended, error }
}
