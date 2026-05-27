import { useRef, useCallback } from 'react'
import SlashMenu from './SlashMenu'
import { useSlashCommand } from '../hooks/useSlashCommand'

export default function Editor({ value, onChange }) {
  const textareaRef = useRef(null)
  const { menuState, openMenu, closeMenu, updateQuery, moveSelection } = useSlashCommand()

  const detectSlash = useCallback((text, pos) => {
    const lineStart = text.lastIndexOf('\n', pos - 1) + 1
    const currentLine = text.slice(lineStart, pos)
    const slashIdx = currentLine.lastIndexOf('/')

    if (slashIdx !== -1) {
      const query = currentLine.slice(slashIdx + 1)
      if (!/\s/.test(query)) {
        return { found: true, slashStart: lineStart + slashIdx, query }
      }
    }
    return { found: false }
  }, [])

  const handleChange = useCallback((e) => {
    const newText = e.target.value
    const pos = e.target.selectionStart
    onChange(newText)

    const { found, slashStart, query } = detectSlash(newText, pos)
    if (found) {
      if (!menuState.visible) openMenu(slashStart)
      updateQuery(query)
    } else {
      if (menuState.visible) closeMenu()
    }
  }, [onChange, detectSlash, menuState.visible, openMenu, closeMenu, updateQuery])

  const applyCommand = useCallback((cmd) => {
    const textarea = textareaRef.current
    if (!textarea) return

    const pos = textarea.selectionStart
    const text = value
    const slashPos = menuState.slashStart

    const before = text.slice(0, slashPos)
    const after = text.slice(pos)
    const inserted = cmd.insert('')
    const newText = before + inserted + after
    const newCursor = slashPos + cmd.cursorOffset

    onChange(newText)
    closeMenu()

    requestAnimationFrame(() => {
      textarea.focus()
      textarea.setSelectionRange(newCursor, newCursor)
    })
  }, [value, menuState.slashStart, onChange, closeMenu])

  const handleKeyDown = useCallback((e) => {
    if (!menuState.visible) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      moveSelection('down')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      moveSelection('up')
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const cmd = menuState.filteredCommands[menuState.selectedIndex]
      if (cmd) applyCommand(cmd)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      closeMenu()
    }
  }, [menuState, moveSelection, applyCommand, closeMenu])

  return (
    <div className="editor-container">
      <div className="panel-header">
        <span className="panel-title">편집기</span>
        <span className="panel-hint">/ 를 입력해 명령어를 사용하세요</span>
      </div>
      <div className="editor-wrapper">
        <textarea
          ref={textareaRef}
          className="editor-textarea"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={"여기에 텍스트를 입력하세요...\n\n/ 를 입력하면 마크다운 명령어 목록이 나타납니다."}
          spellCheck={false}
        />
        <SlashMenu
          menuState={menuState}
          onSelect={applyCommand}
          onClose={closeMenu}
        />
      </div>
    </div>
  )
}
