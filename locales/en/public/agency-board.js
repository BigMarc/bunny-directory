'use strict'
const get = s => document.querySelector(s)
const rows = [...document.querySelectorAll('tbody tr')]
const rowName = row => row.cells[1].firstElementChild.textContent
const sorted = [...rows].sort((a,b) => rowName(a).localeCompare(rowName(b),document.documentElement.lang))
const fixed = ['bunny-agency','bambi-agency'].map(id => rows.find(row=>row.dataset.id===id))
const pool = rows.filter(row=>row.hasAttribute('data-pick'))
const third = get('article:last-child')
let pick
function shuffle() {
  const choices = pool.filter(row=>row!==pick)
  pick = choices[Math.floor(Math.random()*choices.length)]
  third.querySelector('h3').replaceChildren(pick.cells[1].firstElementChild.cloneNode(true))
  third.querySelector('.reviews').replaceWith(pick.querySelector('.reviews').cloneNode(true))
  third.querySelector('b').innerHTML = pick.cells[3].innerHTML
}
get('#shuffle').onclick = shuffle
shuffle()

const dialog = get('dialog')
const selectors = [...dialog.querySelectorAll('select')]
const labels = [...dialog.querySelectorAll('.label')]
function compare() {
  const selected = selectors.map(select=>sorted[select.selectedIndex])
  for (const select of selectors) {
    for (const option of select.options) option.disabled = !option.selected && selected.includes(sorted[option.index])
  }
  dialog.querySelectorAll('.value').forEach(cell=>cell.remove())
  const columns = selected.map(row=>[...Array.from(row.cells).slice(0,4),...row.querySelector('template').content.children])
  labels.forEach((label,i)=>{
    const cells = columns.map(values=>{
      const cell = document.createElement('div')
      cell.className = 'value'
      cell.innerHTML = values[i].innerHTML
      return cell
    })
    label.after(...cells)
  })
}
function show(rowsToCompare) {
  selectors.forEach((select,i)=>{
    if (!select.length) {
      for (const row of sorted) select.add(new Option(rowName(row),row.dataset.id))
      select.onchange = compare
    }
    select.value = rowsToCompare[i].dataset.id
  })
  compare()
  dialog.showModal()
  dialog.scrollTop = 0
}
get('#open').onclick = () => show([...fixed,pick])
get('#close').onclick = () => dialog.close()
get('tbody').onclick = e => {
  const button = e.target.closest('button')
  if (!button) return
  const row = button.closest('tr')
  show([row,...fixed,pick].filter((v,i,list)=>list.indexOf(v)===i).slice(0,3))
}

const search = get('[type=search]')
const platform = get('.filters select')
const rate = get('[type=checkbox]')
const size = 12
const params = new URLSearchParams(location.search)
search.value = params.get('q') || ''
platform.value = params.get('platform') || ''
if (platform.selectedIndex < 0) platform.selectedIndex = 0
rate.checked = params.get('rates') === '1'
const page = Number(params.get('page'))
let offset = Number.isInteger(page) && page > 0 && page <= Math.ceil(rows.length/size) ? (page-1)*size : 0
function render(sync = true) {
  const query = search.value.trim().toLowerCase()
  let total = 0
  for (const row of rows) {
    const matches = rowName(row).toLowerCase().includes(query)
      && (!platform.value || row.dataset.tags.split(' ').includes(platform.value))
      && (!rate.checked || row.hasAttribute('data-rate'))
    row.hidden = !matches || total < offset || total >= offset+size
    if (matches) total++
  }
  if (offset > 0 && offset >= total) return reset()
  if (sync && location.protocol !== 'file:') {
    const url = new URL(location.href)
    const filters = { q: search.value.trim(), platform: platform.value, rates: rate.checked && '1', page: offset && 1+offset/size }
    for (const [key,value] of Object.entries(filters)) {
      if (value) url.searchParams.set(key, value)
      else url.searchParams.delete(key)
    }
    url.hash = Object.values(filters).some(Boolean) ? 'ranking' : ''
    history.replaceState(null, '', url)
  }
  get('#empty').hidden = !!total
  get('output').value = total ? (offset+1)+'–'+Math.min(offset+size,total)+' / '+total : '0'
  get('#prev').disabled = offset===0
  get('#next').disabled = offset+size>=total
}
function reset() { offset=0; render() }
get('.filters').oninput = reset
get('#clear').onclick = () => {
  search.value = platform.value = ''
  rate.checked = false
  reset()
  search.focus()
}
for (const [id,delta] of [['#prev',-size],['#next',size]]) {
  get(id).onclick = () => {
    offset+=delta
    render()
    get('#ranking').focus()
    get('#ranking').scrollIntoView()
  }
}
render(false)
document.documentElement.classList.add('ready')
