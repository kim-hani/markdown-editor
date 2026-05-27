import { useMemo } from 'react'
import { marked, Renderer } from 'marked'
import DOMPurify from 'dompurify'
import hljs from 'highlight.js'
import 'highlight.js/styles/github-dark.css'

const renderer = new Renderer()
renderer.code = ({ text, lang }) => {
  const language = lang && hljs.getLanguage(lang) ? lang : 'plaintext'
  const highlighted = hljs.highlight(text, { language }).value
  return `<pre><code class="hljs language-${language}">${highlighted}</code></pre>`
}

marked.use({ renderer, breaks: true, gfm: true })

export default function Preview({ value }) {
  const html = useMemo(() => {
    if (!value.trim()) return ''
    const raw = marked(value)
    return DOMPurify.sanitize(raw)
  }, [value])

  return (
    <div className="preview-container">
      <div className="panel-header">
        <span className="panel-title">미리보기</span>
        <span className="panel-hint">실시간 렌더링</span>
      </div>
      <div className="preview-wrapper">
        {html ? (
          <div
            className="markdown-body"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <div className="preview-empty">
            <p>왼쪽에 텍스트를 입력하면 미리보기가 나타납니다.</p>
          </div>
        )}
      </div>
    </div>
  )
}
