import { useCallback, useEffect, useRef, useState } from 'react'
import { asset, remember, stored } from '../utils/helpers'
import { wedding } from '../config/wedding.config'

export function useMusic() {
  const audio = useRef<HTMLAudioElement | null>(null)
  const intent = useRef(false)
  const suspended = useRef(false)
  const request = useRef(0)
  const pendingSeek = useRef<number | null>(null)
  const hasStarted = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const available = wedding.features.music && Boolean(wedding.media.music)

  const play = useCallback(() => {
    const player = audio.current
    if (!player || suspended.current || !intent.current) return
    const currentRequest = ++request.current
    // This call stays directly in the Open/Play gesture, including on mobile.
    void player.play().catch(() => {
      if (request.current === currentRequest) {
        intent.current = false
        setPlaying(false)
      }
    })
  }, [])

  useEffect(() => {
    if (!available) return
    const player = new Audio(asset(wedding.media.music))
    player.preload = 'auto'
    player.volume = wedding.media.musicVolume
    audio.current = player
    const volume = () => {
      player.volume =
        player.currentTime < wedding.media.musicLoopStart
          ? wedding.media.openingVolume
          : wedding.media.musicVolume
    }
    const metadata = () => {
      if (pendingSeek.current !== null) {
        player.currentTime = pendingSeek.current < player.duration ? pendingSeek.current : 0
        pendingSeek.current = null
      }
      volume()
    }
    const repeat = () => {
      // Reuse the authorized player and omit the opening cue on later loops.
      player.currentTime =
        wedding.media.musicLoopStart < player.duration ? wedding.media.musicLoopStart : 0
      volume()
      play()
    }
    const fail = () => {
      request.current += 1
      intent.current = false
      player.pause()
      setError(true)
      setPlaying(false)
    }
    player.addEventListener('loadedmetadata', metadata)
    player.addEventListener('timeupdate', volume)
    player.addEventListener('ended', repeat)
    player.addEventListener('error', fail)
    return () => {
      request.current += 1
      player.pause()
      player.removeEventListener('loadedmetadata', metadata)
      player.removeEventListener('timeupdate', volume)
      player.removeEventListener('ended', repeat)
      player.removeEventListener('error', fail)
      player.removeAttribute('src')
      player.load()
      audio.current = null
    }
  }, [available, play])

  function begin(position?: number) {
    const player = audio.current
    if (!player || error) return
    if (position !== undefined) {
      pendingSeek.current = position
      if (player.readyState >= 1) {
        player.currentTime = position < player.duration ? position : 0
        pendingSeek.current = null
      }
      player.volume =
        position < wedding.media.musicLoopStart
          ? wedding.media.openingVolume
          : wedding.media.musicVolume
    }
    hasStarted.current = true
    intent.current = true
    setPlaying(true)
    play()
  }

  function start() {
    if (available && stored('gk-music', 'on') === 'on') begin(0)
  }
  function toggle() {
    const next = !intent.current
    if (next) begin(hasStarted.current ? undefined : wedding.media.musicLoopStart)
    else {
      ++request.current
      intent.current = false
      audio.current?.pause()
      setPlaying(false)
    }
    remember('gk-music', next ? 'on' : 'off')
  }
  const setSuspended = useCallback(
    (value: boolean) => {
      suspended.current = value
      if (value) {
        ++request.current
        audio.current?.pause()
      } else play()
    },
    [play],
  )

  return { available: available && !error, playing, start, toggle, setSuspended, error }
}
