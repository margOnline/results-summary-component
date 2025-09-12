const summaryTable = document.querySelector('table')
const resultElement = document.querySelector('.score')

async function renderDynamicData() {
  try {
    const response = await fetch('./data.json')
    const data = await response.json()

    renderSummaryTable(data)
    renderScore(data)
  } catch (error) {
    console.error('Something went wrong: ', error)
  }
}
function renderScore(data) {
  const pElement = document.createElement('p')
  pElement.textContent = 'of 100'
  resultElement.textContent = calculateScore(data)
  resultElement.appendChild(pElement)
}
function calculateScore(data) {
  const totalScore = data.reduce((acc, category) => acc + category.score, 0)
  return Math.round(totalScore / data.length)
}

function renderSummaryTable(data) {
  data.forEach((category) => {
    const tr = document.createElement('tr')
    tr.className = category.category.toLowerCase()

    const categoryTd = document.createElement('td')
    categoryTd.textContent = category.category
    tr.appendChild(categoryTd)
    const dataTd = document.createElement('td')
    dataTd.textContent = category.score
    const tdSpan = document.createElement('span')
    tdSpan.textContent = ' / 100'
    dataTd.appendChild(tdSpan)

    tr.appendChild(dataTd)
    summaryTable.appendChild(tr)
  })
}

renderDynamicData()
