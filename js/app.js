/**
 * Main application file for textarea.my
 */

import { debounce } from './utils.js'
import { parseMarkdown } from './markdown.js'
import { Editor } from './editor.js'
import { setFromHash, getHash, updateTitle, saveToLocalStorage, loadFromLocalStorage } from './storage.js'
import { downloadHTML } from './download.js'
import { initUI } from './ui.js'
import { initTheme, cycleTheme } from './theme.js'

// Initialize theme
initTheme()

// Initialize UI
initUI()

// Initialize editor
const article = document.querySelector('article')
const editor = new Editor(article, parseMarkdown)

// Event listeners
article.addEventListener('input', debounce(500, save))
article.addEventListener('blur', save)
article.addEventListener('click', event => {
  if (event.target.tagName === 'A') window.open(event.target.getAttribute('href'), '_blank')
})

addEventListener('DOMContentLoaded', load)
addEventListener('hashchange', load)
addEventListener('load', () => new MutationObserver(save).observe(article, {attributeFilter: ['style']}))
addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.code === 'KeyS') {
    e.preventDefault()
    downloadHTML()
  }
})

// Register service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
}

// Add theme switcher to menu
const themeButton = document.querySelector('#theme-toggle')
if (themeButton) {
  themeButton.addEventListener('click', (e) => {
    e.preventDefault()
    cycleTheme()
  })
}

console.log('%cGitHub https://github.com/antonmedv/textarea', 'font-size: 16px; border: 1px solid lightblue; border-radius: 12px; padding: 10px 14px; ')

/**
 * Load content from URL hash or localStorage
 */
async function load() {
  try {
    if (location.hash !== '') await setFromHash(location.hash, article, editor)
    else {
      await setFromHash(loadFromLocalStorage() ?? '', article, editor)
      if (article.textContent) history.replaceState({}, '', await getHash(article))
    }
  } catch (e) {
    article.textContent = ''
    article.removeAttribute('style')
  }
  updateTitle(article)
}

/**
 * Save content to URL hash and localStorage
 */
async function save() {
  const hash = await getHash(article)
  if (location.hash !== hash) history.replaceState({}, '', hash)
  saveToLocalStorage(hash)
  updateTitle(article)
}
