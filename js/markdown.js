/**
 * Markdown parser for textarea.my
 * Parses markdown syntax and applies CSS classes
 */

/**
 * Parse markdown and apply styling
 * @param {HTMLElement} element - element containing markdown text
 */
export function parseMarkdown(element) {
  const input = element.textContent
  const frag = document.createDocumentFragment()

  const matchers = [
    {name: 'md-codeblock', re: /```[^\n]*\n[\s\S]*?\n```/y},
    {name: 'md-codeblock', re: /~~~[^\n]*\n[\s\S]*?\n~~~/y},
    {name: 'md-h1', re: /^#[ \t]+[^\n]*$/my},
    {name: 'md-h2', re: /^##[ \t]+[^\n]*$/my},
    {name: 'md-h3', re: /^###[ \t]+[^\n]*$/my},
    {name: 'md-h4', re: /^####[ \t]+[^\n]*$/my},
    {name: 'md-h5', re: /^#####[ \t]+[^\n]*$/my},
    {name: 'md-h6', re: /^######[ \t]+[^\n]*$/my},
    {name: 'md-code', re: /`[^`\n]*`/y},
    {name: 'md-bold', re: /\*\*[^*\n]+?\*\*/y},
    {name: 'md-bold', re: /__[^_\n]+?__/y},
    {name: 'md-strike', re: /~~[^~\n]+?~~/y},
    {name: 'md-italic', re: /\*[^*\n]+?\*/y},
    {name: 'md-italic', re: /_[^_\n]+?_/y},
    {name: 'md-url', re: /https?:\/\/[^\s<>()\[\]{}\"'`]+/y},
  ]

  const specials = ['`', '~', '*', '#', '_', 'h']

  let i = 0
  while (i < input.length) {
    let matched = false
    for (const m of matchers) {
      m.re.lastIndex = i
      const res = m.re.exec(input)
      if (res && res.index === i) {
        const raw = res[0]
        if (m.name === 'md-url') {
          const a = document.createElement('a')
          a.className = 'md-url'
          a.href = raw
          a.textContent = raw
          a.target = '_blank'
          a.rel = 'noopener noreferrer'
          frag.appendChild(a)
        } else {
          const span = document.createElement('span')
          span.className = m.name
          span.textContent = raw
          frag.appendChild(span)
        }
        i += raw.length
        matched = true
        break
      }
    }

    if (matched) continue

    let next = input.length
    for (const ch of specials) {
      const idx = input.indexOf(ch, i)
      if (idx !== -1 && idx < next) next = idx
    }

    if (next === i) {
      frag.appendChild(document.createTextNode(input[i]))
      i++
      continue
    }

    frag.appendChild(document.createTextNode(input.slice(i, next)))
    i = next
  }

  element.textContent = ''
  element.appendChild(frag)
  element.normalize()
}
