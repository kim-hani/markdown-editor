import { useEffect, useRef } from 'react'
import { CATEGORIES } from '../data/commands'

export default function SlashMenu({ menuState, onSelect, onClose }) {
  const { visible, filteredCommands, selectedIndex, query } = menuState
  const listRef = useRef(null)
  const selectedRef = useRef(null)

  useEffect(() => {
    if (selectedRef.current) {
      selectedRef.current.scrollIntoView({ block: 'nearest' })
    }
  }, [selectedIndex])

  if (!visible) return null

  const grouped = CATEGORIES.reduce((acc, cat) => {
    const cmds = filteredCommands.filter(c => c.category === cat)
    if (cmds.length > 0) acc[cat] = cmds
    return acc
  }, {})

  return (
    <div className="slash-menu" role="listbox" aria-label="마크다운 명령어 목록">
      {filteredCommands.length === 0 ? (
        <div className="slash-menu-empty">
          <span className="text-gray-400 text-sm">일치하는 명령어가 없습니다</span>
        </div>
      ) : (
        <div ref={listRef} className="slash-menu-list">
          {Object.entries(grouped).map(([category, cmds]) => (
            <div key={category}>
              <div className="slash-menu-category">{category}</div>
              {cmds.map((cmd) => {
                const globalIndex = filteredCommands.indexOf(cmd)
                const isSelected = globalIndex === selectedIndex
                return (
                  <button
                    key={cmd.id}
                    ref={isSelected ? selectedRef : null}
                    className={`slash-menu-item ${isSelected ? 'selected' : ''}`}
                    onMouseDown={(e) => {
                      e.preventDefault()
                      onSelect(cmd)
                    }}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <div className="slash-menu-item-content">
                      <span className="slash-menu-item-label">{cmd.label}</span>
                      <span className="slash-menu-item-keyword">/{cmd.keyword}</span>
                    </div>
                    <span className="slash-menu-item-desc">{cmd.description}</span>
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
