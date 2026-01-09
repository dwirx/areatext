/**
 * UI functionality for textarea.my
 * Handles menu, notifications, ripple effects
 */

import { downloadHTML, downloadTXT } from './download.js'

/**
 * Initialize UI components
 */
export function initUI() {
  const menu = document.querySelector('#menu')
  const button = document.querySelector('#button')
  const qr = document.querySelector('#qr')
  const shareLink = document.querySelector('#share-link')
  const saveAsHTML = document.querySelector('#save-as-html')
  const saveAsText = document.querySelector('#save-as-text')

  button.addEventListener('click', event => {
    if (event.clientX || event.targetTouches) ripple(event)
    menu.classList.toggle('visible')
    qr.setAttribute('href', '/qr' + location.hash)
    shareLink.setAttribute('href', location.href)
  })

  function hideMenu() {
    menu.classList.remove('visible')
  }

  document.body.addEventListener('click', event => {
    let t = event.target
    if (t.closest('#menu')) return
    if (t.closest('#button')) return
    if (t.closest('.ripple')) return
    menu.classList.remove('visible')
  })

  shareLink.addEventListener('click', event => {
    event.preventDefault()
    if (!navigator.clipboard) {
      alert('Your browser does not support clipboard API')
      return
    }
    navigator.clipboard.writeText(location.href)
    notify('Link copied')
    hideMenu()
  })

  saveAsHTML.addEventListener('click', event => {
    event.preventDefault()
    downloadHTML()
    hideMenu()
  })

  saveAsText.addEventListener('click', event => {
    event.preventDefault()
    downloadTXT()
    hideMenu()
  })
}

/**
 * Show notification message
 * @param {string} message - message to display
 */
export function notify(message) {
  const notification = document.querySelector('#notification')
  notification.classList.add('visible')
  notification.textContent = message
  setTimeout(() => notification.classList.remove('visible'), 2e3)
}

/**
 * Create ripple effect on button click
 * @param {Event} event - click event
 */
function ripple(event) {
  const button = event.currentTarget
  const circle = document.createElement('span')
  const diameter = Math.max(button.clientWidth, button.clientHeight)
  const radius = diameter / 2
  circle.style.width = circle.style.height = `${diameter}px`
  circle.style.left = `${(event.clientX || event.targetTouches[0].pageX) - button.offsetLeft - radius}px`
  circle.style.top = `${(event.clientY || event.targetTouches[0].pageY) - button.offsetTop - radius}px`
  circle.classList.add('ripple')
  const ripple = button.getElementsByClassName('ripple')[0]
  if (ripple) ripple.remove()
  button.appendChild(circle)
}
