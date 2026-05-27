import { useState, useCallback } from 'react'
import { COMMANDS } from '../data/commands'

export function useSlashCommand() {
  const [menuState, setMenuState] = useState({
    visible: false,
    query: '',
    filteredCommands: COMMANDS,
    selectedIndex: 0,
    slashStart: -1,
  })

  const openMenu = useCallback((slashStart) => {
    setMenuState({
      visible: true,
      query: '',
      filteredCommands: COMMANDS,
      selectedIndex: 0,
      slashStart,
    })
  }, [])

  const closeMenu = useCallback(() => {
    setMenuState(prev => ({ ...prev, visible: false, query: '', slashStart: -1 }))
  }, [])

  const updateQuery = useCallback((query) => {
    const filtered = COMMANDS.filter(cmd =>
      cmd.keyword.includes(query) ||
      cmd.label.includes(query) ||
      cmd.description.includes(query)
    )
    setMenuState(prev => ({
      ...prev,
      query,
      filteredCommands: filtered,
      selectedIndex: 0,
    }))
  }, [])

  const moveSelection = useCallback((direction) => {
    setMenuState(prev => {
      const len = prev.filteredCommands.length
      if (len === 0) return prev
      const next = direction === 'up'
        ? (prev.selectedIndex - 1 + len) % len
        : (prev.selectedIndex + 1) % len
      return { ...prev, selectedIndex: next }
    })
  }, [])

  return { menuState, openMenu, closeMenu, updateQuery, moveSelection }
}
