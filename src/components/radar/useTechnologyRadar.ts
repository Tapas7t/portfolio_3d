import { useState, useCallback } from 'react'

export interface TechnologyRadarState {
  // 1. Laser Targeting State (visual targeting & light-to-dark transition; does NOT auto-open cards)
  targetedCategory: string | null
  // 2. Category Hover / Selection State (pointer interaction opening technology cards)
  hoveredCategory: string | null
  // 3. Technology Subcard Hover State (reveals individual technology details)
  hoveredTechnology: string | null
  // Persistent click/tap lock state
  lockedCategory: string | null
  isLocked: boolean

  // Unified active category for laser alignment & robot orientation
  activeCategory: string | null

  // Action handlers
  setTargetedCategory: (id: string | null) => void
  setHoveredCategory: (id: string | null) => void
  setHoveredTechnology: (name: string | null) => void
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
 * Stage 7.3.3 Independent State Architecture:
 * - targetedCategory: controlled by laser targeting & cursor scan (highlights name, triggers impact)
 * - hoveredCategory: controlled by pointer interaction with category tag (opens floating subcards)
 * - hoveredTechnology: controlled by pointer entering an individual card (reveals specific details)
 */
export function useTechnologyRadar(initialCategory: string | null = null): TechnologyRadarState {
  const [lockedCategory, setLockedCategory] = useState<string | null>(initialCategory)
  const [targetedCategory, setTargetedCategory] = useState<string | null>(initialCategory)
  const [hoveredCategory, setHoveredCategoryState] = useState<string | null>(null)
  const [hoveredTechnology, setHoveredTechnologyState] = useState<string | null>(null)

  const isLocked = lockedCategory !== null
  // The category the robot & laser orient toward:
  // Priority: Locked category > Hovered category > Targeted category
  const activeCategory = lockedCategory || hoveredCategory || targetedCategory

  // Hovering a category tag sets BOTH hoveredCategory (opens cards) and targetedCategory (points laser)
  const handleCategoryHover = useCallback((id: string) => {
    setHoveredCategoryState(id)
    setTargetedCategory(id)
  }, [])

  const handleCategoryLeave = useCallback(() => {
    setHoveredCategoryState(null)
    setHoveredTechnologyState(null)
    // If not locked, also clear laser targeting
    setTargetedCategory((prev) => (lockedCategory ? prev : null))
  }, [lockedCategory])

  const handleCategoryClick = useCallback((id: string) => {
    setLockedCategory((prev) => {
      const next = prev === id ? null : id
      if (next) {
        setHoveredCategoryState(next)
        setTargetedCategory(next)
      } else {
        setHoveredCategoryState(null)
        setHoveredTechnologyState(null)
        setTargetedCategory(null)
      }
      return next
    })
  }, [])

  const handleCategoryFocus = useCallback((id: string) => {
    setHoveredCategoryState(id)
    setTargetedCategory(id)
  }, [])

  const handleCategoryBlur = useCallback(() => {
    setHoveredCategoryState(null)
    setHoveredTechnologyState(null)
    setTargetedCategory((prev) => (lockedCategory ? prev : null))
  }, [lockedCategory])

  const clearSelection = useCallback(() => {
    setLockedCategory(null)
    setHoveredCategoryState(null)
    setHoveredTechnologyState(null)
    setTargetedCategory(null)
  }, [])

  const setHoveredCategory = useCallback((id: string | null) => {
    setHoveredCategoryState(id)
    if (id) {
      setTargetedCategory(id)
    }
  }, [])

  const setHoveredTechnology = useCallback((name: string | null) => {
    setHoveredTechnologyState(name)
  }, [])

  return {
    targetedCategory,
    hoveredCategory: lockedCategory || hoveredCategory,
    hoveredTechnology,
    lockedCategory,
    isLocked,
    activeCategory,
    setTargetedCategory,
    setHoveredCategory,
    setHoveredTechnology,
    handleCategoryHover,
    handleCategoryLeave,
    handleCategoryClick,
    handleCategoryFocus,
    handleCategoryBlur,
    clearSelection,
  }
}
