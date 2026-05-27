import { useState } from 'react'
import Editor from './components/Editor'
import Preview from './components/Preview'
import ReferencePanel from './components/ReferencePanel'

const INITIAL_TEXT = `# 마크다운 에디터에 오신 것을 환영합니다!

**/** 를 입력하면 명령어 목록이 나타납니다.

## 빠른 시작

- \`/제목1\` → H1 제목
- \`/굵게\` → **굵은 텍스트**
- \`/목록\` → 불릿 리스트
- \`/코드블록\` → 코드 블록

> 마크다운 문법을 몰라도 괜찮습니다. 슬래쉬 명령어로 모든 것을 할 수 있습니다!
`

export default function App() {
  const [text, setText] = useState(INITIAL_TEXT)

  return (
    <div className="app-layout">
      <header className="app-header">
        <h1 className="app-title">마크다운 에디터</h1>
        <span className="app-subtitle">/ 를 입력해 명령어를 사용하세요</span>
      </header>
      <main className="app-main">
        <Editor value={text} onChange={setText} />
        <Preview value={text} />
        <ReferencePanel />
      </main>
    </div>
  )
}
