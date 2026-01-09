/**
 * Theme switcher for textarea.my
 * Handles light/dark/auto theme modes
 */

import { notify } from './ui.js'

const THEME_KEY = 'textarea-theme'
const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  AUTO: 'auto'
}

/**
 * Initialize theme system
 */
export function initTheme() {
  const savedTheme = getTheme()
  applyTheme(savedTheme)
  updateThemeIndicator(savedTheme)

  // Listen for system theme changes when in auto mode
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', () => {
    if (getTheme() === THEMES.AUTO) {
      applyTheme(THEMES.AUTO)
    }
  })
}

/**
 * Get current theme from localStorage
 * @returns {string} current theme (light/dark/auto)
 */
export function getTheme() {
  return localStorage.getItem(THEME_KEY) || THEMES.AUTO
}

/**
 * Set and apply theme
 * @param {string} theme - theme to apply (light/dark/auto)
 */
export function setTheme(theme) {
  localStorage.setItem(THEME_KEY, theme)
  applyTheme(theme)
  updateThemeIndicator(theme)
}

/**
 * Cycle to next theme
 */
export function cycleTheme() {
  const current = getTheme()
  let next

  switch(current) {
    case THEMES.LIGHT:
      next = THEMES.DARK
      break
    case THEMES.DARK:
      next = THEMES.AUTO
      break
    case THEMES.AUTO:
    default:
      next = THEMES.LIGHT
      break
  }

  setTheme(next)
  notify(`Theme: ${getThemeLabel(next)}`)
}

/**
 * Apply theme to document
 * @param {string} theme - theme to apply
 */
function applyTheme(theme) {
  const html = document.documentElement

  if (theme === THEMES.LIGHT) {
    html.setAttribute('data-theme', 'light')
    updateMetaThemeColor('#ffffff')
  } else if (theme === THEMES.DARK) {
    html.setAttribute('data-theme', 'dark')
    updateMetaThemeColor('#000000')
  } else {
    // Auto mode - use system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    html.setAttribute('data-theme', prefersDark ? 'dark' : 'light')
    updateMetaThemeColor(prefersDark ? '#000000' : '#ffffff')
  }
}

/**
 * Update meta theme-color tag
 * @param {string} color - color to set
 */
function updateMetaThemeColor(color) {
  const metas = document.querySelectorAll('meta[name="theme-color"]')
  metas.forEach(meta => {
    meta.setAttribute('content', color)
  })
}

/**
 * Update theme indicator in UI
 * @param {string} theme - current theme
 */
function updateThemeIndicator(theme) {
  const indicator = document.querySelector('.theme-indicator')
  if (indicator) {
    indicator.textContent = getThemeIcon(theme)
  }
}

/**
 * Get theme label
 * @param {string} theme - theme
 * @returns {string} human-readable label
 */
function getThemeLabel(theme) {
  switch(theme) {
    case THEMES.LIGHT: return 'Light'
    case THEMES.DARK: return 'Dark'
    case THEMES.AUTO: return 'Auto'
    default: return 'Auto'
  }
}

/**
 * Get theme icon
 * @param {string} theme - theme
 * @returns {string} icon character
 */
function getThemeIcon(theme) {
  switch(theme) {
    case THEMES.LIGHT: return '☀️'
    case THEMES.DARK: return '🌙'
    case THEMES.AUTO: return '⚙️'
    default: return '⚙️'
  }
}

export { THEMES }
