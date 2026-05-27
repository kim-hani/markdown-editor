import { useState, useMemo } from 'react'
import { COMMANDS, CATEGORIES } from '../data/commands'

export default function ReferencePanel() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('전체')

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return COMMANDS.filter(cmd => {
      const matchesSearch = !q ||
        cmd.label.includes(q) ||
        cmd.keyword.includes(q) ||
        cmd.description.includes(q) ||
        cmd.syntax.includes(q)
      const matchesCategory = activeCategory === '전체' || cmd.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [search, activeCategory])

  return (
    <div className="reference-container">
      <div className="panel-header">
        <span className="panel-title">레퍼런스</span>
      </div>
      <div className="reference-search">
        <input
          type="text"
          placeholder="명령어 검색..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="reference-input"
        />
      </div>
      <div className="reference-categories">
        {['전체', ...CATEGORIES].map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="reference-list">
        {filtered.length === 0 ? (
          <p className="reference-empty">검색 결과가 없습니다</p>
        ) : (
          filtered.map(cmd => (
            <div key={cmd.id} className="reference-item">
              <div className="reference-item-header">
                <span className="reference-label">{cmd.label}</span>
                <code className="reference-keyword">/{cmd.keyword}</code>
              </div>
              <div className="reference-syntax">
                <code>{cmd.syntax}</code>
              </div>
              <p className="reference-desc">{cmd.description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
