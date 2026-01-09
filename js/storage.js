/**
 * Storage management for textarea.my
 * Handles compression, localStorage, and URL hash
 */

import { compress, decompress } from './utils.js'

/**
 * Set content from URL hash
 * @param {string} hash - URL hash
 * @param {HTMLElement} article - article element
 * @param {Object} editor - editor instance
 */
export async function setFromHash(hash, article, editor) {
  if (!hash) return
  const [content, style] = (await decompress(hash.slice(1))).split('\x00')
  editor.set(content)
  if (style) article.setAttribute('style', style)
}

/**
 * Get URL hash from current content
 * @param {HTMLElement} article - article element
 * @returns {Promise<string>} URL hash
 */
export async function getHash(article) {
  const style = article.getAttribute('style')
  const content = article.textContent + (style !== null ? '\x00' + style : '')
  return '#' + await compress(content)
}

/**
 * Update page title based on content
 * @param {HTMLElement} article - article element
 */
export function updateTitle(article) {
  const match = article.textContent.match(/^\n*#(.+)\n/)
  document.title = match?.[1] ?? 'Textarea'
}

/**
 * Save to localStorage
 * @param {string} hash - URL hash to save
 */
export function saveToLocalStorage(hash) {
  try {
    localStorage.setItem('hash', hash)
  } catch (e) {
    // Silently fail if localStorage is full or unavailable
  }
}

/**
 * Load from localStorage
 * @returns {string|null} saved hash
 */
export function loadFromLocalStorage() {
  return localStorage.getItem('hash')
}
