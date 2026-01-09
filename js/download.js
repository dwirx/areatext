/**
 * Download functionality for textarea.my
 * Handles saving as HTML and TEXT files
 */

import { updateTitle } from './storage.js'

/**
 * Download document as HTML file
 */
export async function downloadHTML() {
  updateTitle(document.querySelector('article'))
  const doc = document.documentElement.cloneNode(true)
  doc.querySelectorAll('script').forEach(s => s.remove())
  doc.querySelectorAll('.noprint').forEach(s => s.remove())
  doc.querySelector('article').removeAttribute('contenteditable')
  const html = '<!DOCTYPE html>\n' + doc.outerHTML

  if ('showSaveFilePicker' in window) {
    try {
      const handle = await showSaveFilePicker({
        suggestedName: document.title + '.html',
        types: [{
          description: 'HTML file',
          accept: {'text/html': ['.html']},
        }],
      })
      const writable = await handle.createWritable()
      await writable.write(html)
      await writable.close()
      return
    } catch (e) {
      if (e.name === 'AbortError') return
    }
  }

  const blob = new Blob([html], {type: 'text/html'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = document.title + '.html'
  a.click()
  URL.revokeObjectURL(url)
}

/**
 * Download document as TEXT file
 */
export async function downloadTXT() {
  updateTitle(document.querySelector('article'))
  const text = document.querySelector('article').textContent

  if ('showSaveFilePicker' in window) {
    try {
      const handle = await showSaveFilePicker({
        suggestedName: document.title + '.txt',
        types: [{
          description: 'TEXT file',
          accept: {'text/plain': ['.txt']},
        }],
      })
      const writable = await handle.createWritable()
      await writable.write(text)
      await writable.close()
      return
    } catch (e) {
      if (e.name === 'AbortError') return
    }
  }

  const blob = new Blob([text], {type: 'text/plain'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = document.title + '.txt'
  a.click()
  URL.revokeObjectURL(url)
}
