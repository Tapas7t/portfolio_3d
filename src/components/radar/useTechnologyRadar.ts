import { useState, useCallback } from 'react'

export interface TechnologyRadarState {
  activeCategory: string | null
  lockedCategory: string | null
  hoveredCategory: string | null
  isLocked: boolean
  handleCategoryHover: (id: string) => void
  handleCategoryLeave: () => void
  handleCategoryClick: (id: string) => void
  handleCategoryFocus: (id: string) => void
  handleCategoryBlur: () => void
  clearSelection: () => void
}

/**
 * useTechnologyRadar
 * 
 * Manages category targeting, desktop hover, keyboard focus,
 * and persistent click/tap selection lock.
 */
export function useTechnologyRadar(initialCategory: string | null = null): TechnologyRadarState {
  const [lockedCategory, setLockedCategory] = useState<string | null>(initialCategory)
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  // Priority hierarchy per specification:
  // 1. Locked category
  // 2. Hovered or keyboard-focused category
  // 3. Cursor tracking
  // 4. Idle state
  const activeCategory = lockedCategory || hoveredCategory
  const isLocked = lockedCategory !== null

  const handleCategoryHover = useCallback((id: string) => {
    setHoveredCategory(id)
  }, [])

  const handleCategoryLeave = useCallback(() => {
    setHoveredCategory(null)
  }, [])

  const handleCategoryClick = useCallback((id: string) => {
    setLockedCategory((prev) => (prev === id ? null : id))
    setHoveredCategory(null)
  }, [])

  const handleCategoryFocus = useCallback((id: string) => {
    setHoveredCategory(id)
  }, [])

  const handleCategoryBlur = useCallback(() => {
    setHoveredCategory(null)
  }, [])

  const clearSelection = useCallback(() => {
    setHoveredCategory(null)
    setLockedCategory(null)
  }, [])

  return {
    activeCategory,
    lockedCategory,
    hoveredCategory,
    isLocked,
    handleCategoryHover,
    handleCategoryLeave,
    handleCategoryClick,
    handleCategoryFocus,
    handleCategoryBlur,
    clearSelection,
  }
}
