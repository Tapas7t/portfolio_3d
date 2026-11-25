import { useState, useEffect } from 'react'

/**
 * radarState.ts
 * 
 * Lightweight event-driven state manager for Technology Radar targeting:
 * - Broadcasts full-viewport darkness state across the application
 * - Coordinates top navigation, floating bottom capsule, and section themes
 * - Avoids heavy global context or extra runtime dependencies
 */

const RADAR_DARK_EVENT = 'agy-radar-dark-change'

interface RadarDarkEventDetail {
  isDark: boolean
  activeCategory: string | null
}

let currentDarkState: RadarDarkEventDetail = {
  isDark: false,
  activeCategory: null,
}

/**
 * Dispatches the dark targeting state to all listeners and updates document attributes
 */
export function setRadarDarkState(isDark: boolean, activeCategory: string | null = null) {
  currentDarkState = { isDark, activeCategory }

  if (typeof document !== 'undefined') {
    if (isDark) {
      document.documentElement.setAttribute('data-radar-dark', 'true')
    } else {
      document.documentElement.removeAttribute('data-radar-dark')
    }
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<RadarDarkEventDetail>(RADAR_DARK_EVENT, {
        detail: currentDarkState,
      })
    )
  }
}

/**
 * React hook to subscribe to the global radar targeting atmosphere state
 */
export function useRadarDarkState(): RadarDarkEventDetail {
  const [state, setState] = useState<RadarDarkEventDetail>(currentDarkState)

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<RadarDarkEventDetail>
      if (customEvent.detail) {
        setState(customEvent.detail)
      }
    }

    window.addEventListener(RADAR_DARK_EVENT, handler)
    return () => window.removeEventListener(RADAR_DARK_EVENT, handler)
  }, [])

  return state
}
