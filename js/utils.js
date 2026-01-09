/**
 * Utility functions for textarea.my
 */

/**
 * Debounce function - delays execution until after wait time
 * @param {number} ms - milliseconds to wait
 * @param {Function} fn - function to debounce
 * @returns {Function} debounced function
 */
export function debounce(ms, fn) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), ms)
  }
}

/**
 * Compress string using deflate-raw algorithm
 * @param {string} string - string to compress
 * @returns {Promise<string>} base64url encoded compressed string
 */
export async function compress(string) {
  const byteArray = new TextEncoder().encode(string)
  const stream = new CompressionStream('deflate-raw')
  const writer = stream.writable.getWriter()
  writer.write(byteArray)
  writer.close()
  const buffer = await new Response(stream.readable).arrayBuffer()
  return new Uint8Array(buffer).toBase64({alphabet: 'base64url'})
}

/**
 * Decompress base64url encoded string
 * @param {string} b64 - base64url encoded compressed string
 * @returns {Promise<string>} decompressed string
 */
export async function decompress(b64) {
  const byteArray = Uint8Array.fromBase64(b64, {alphabet: 'base64url'})
  const stream = new DecompressionStream('deflate-raw')
  const writer = stream.writable.getWriter()
  writer.write(byteArray)
  writer.close()
  const buffer = await new Response(stream.readable).arrayBuffer()
  return new TextDecoder().decode(buffer)
}

/**
 * Escape HTML special characters
 * @param {string} text - text to escape
 * @returns {string} escaped text
 */
export function escapeHtml(text) {
  const map = {
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    '"': '&quot;'
  }
  let result = ''
  for (let i = 0; i < text.length; i++) {
    const char = text.charAt(i)
    result += map[char] || char
  }
  return result
}
