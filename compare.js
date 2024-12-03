const first = document.querySelector('#first')
const second = document.querySelector('#second')
const summary = document.querySelector('output')

function compare() {
  const a = homes.find(h => h.id === first.value)
  const b = homes.find(h => h.id === second.value)
  if (!a || !b) {
    summary.textContent = 'Choose two homes to compare rent and land.'
    return
  }
  if (a === b) {
    summary.textContent = 'Choose a different second home.'
    return
  }
  const delta = b.rent - a.rent
  const acres = b.acres - a.acres
  const size = Math.abs(acres) === 1 ? 'acre' : 'acres'
  const cost = delta ? `${money(Math.abs(delta))} ${delta > 0 ? 'more' : 'less'}` : 'the same'
  const landChange = acres ? `${Math.abs(acres)} ${acres > 0 ? 'more' : 'fewer'} ${size}` : 'the same acreage'
  summary.textContent = `Compared with ${a.name}, ${b.name} costs ${cost} per month and has ${landChange}.`
}

for (const menu of [first, second]) {
  menu.add(new Option('Choose a home', ''))
  for (const home of homes) menu.add(new Option(home.name, home.id))
  menu.onchange = compare
}
compare()
