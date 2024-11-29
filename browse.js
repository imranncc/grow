const form = document.querySelector('form')
const results = document.querySelector('#results')

// Vary the contours and roofline while keeping each illustration stable across searches.
function landscape(id) {
  const i = homes.findIndex(home => home.id === id)
  const x = 55 + i * 37
  const rise = 15 * (i % 3)
  const sky = ['#f7cfaa','#c0dadb','#f4df9f'][i % 3]
  return `<svg aria-hidden="true" viewBox="0 0 360 170">
    <rect width="360" height="170" fill="${sky}"/>
    <circle cx="${300-i*48}" cy="45" r="24" fill="#fff3cc"/>
    <path fill="#809884" d="M0 95 Q130 ${rise-28} 360 100 V170 H0Z"/>
    <path fill="#486954" d="M0 130 Q270 ${rise} 360 75 V170 H0Z"/>
    <g transform="translate(${x} 76)">
      <path fill="#ffefd5" d="M0 14L18 -5L36 14H70V45H0Z"/>
      <path fill="#ac4c30" d="M14 -6H55L75 15H34Z"/>
      <path fill="#273f34" d="M12 42V22H24V42 M45 21h12v10H45Z"/>
      <path fill="#193f38" d="M-25 46Q-17 -73 -7 46Z"/>
    </g>
    <path fill="#b6bc68" d="M0 104 Q180 ${112+rise} 360 95 V170 H0Z"/>
    <path fill="#345548" d="M0 170 Q150 ${85+rise} 360 149 V170Z"/>
  </svg>`
}

function route(state, id) {
  const next = new URLSearchParams(state)
  if (id) next.set('home', id)
  else next.delete('home')
  return '#' + next
}

function render() {
  const state = new URLSearchParams(location.hash.slice(1))
  for (const select of form.querySelectorAll('select')) {
    select.value = state.get(select.name) || ''
    if (!select.value) state.delete(select.name)
    else state.set(select.name, select.value)
  }
  const matches = homes.filter(h =>
    h.rent <= (Number(state.get('rent')) || Infinity) &&
    h.acres >= Number(state.get('land')))
    .sort((a,b) => a.rent - b.rent || a.id.localeCompare(b.id))
  const detail = state.has('home')
  const visible = detail ? matches.filter(h => h.id === state.get('home')) : matches
  const title = detail ? (visible.length ? 'Home details' : 'Home unavailable for these filters')
    : matches.length ? matches.length + (matches.length === 1 ? ' home' : ' homes') + ' · Lowest rent first'
    : 'No homes found. Try a higher rent or less land.'
  results.innerHTML = `<h2 tabindex="-1">${title}</h2>
    ${detail ? `<a href="${route(state)}">← Back to results</a>` : ''}
    <div class="grid">${visible.map(h => `<article>
      ${landscape(h.id)}
      <div><h3>${detail ? h.name : `<a href="${route(state,h.id)}">${h.name}</a>`}</h3>
      <b>${money(h.rent)}</b> / month · ${h.acres} ac · ${h.beds} bd
      ${detail ? `<p>${h.note}</p>` : ''}</div>
    </article>`).join('')}</div>`
}

form.onsubmit = event => {
  event.preventDefault()
  const filters = new URLSearchParams(new FormData(form))
  for (const key of ['rent','land']) if (!filters.get(key)) filters.delete(key)
  location.hash = filters.toString()
}
window.addEventListener('hashchange', () => {
  render()
  results.querySelector('h2').focus()
})
render()

form.querySelector('a').onclick = () => form.reset()
