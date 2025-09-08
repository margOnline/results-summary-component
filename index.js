const data = [
  {
    'category': 'Reaction',
    'score': 80,
    'icon': './assets/images/icon-reaction.svg',
  },
  {
    'category': 'Memory',
    'score': 92,
    'icon': './assets/images/icon-memory.svg',
  },
  {
    'category': 'Verbal',
    'score': 61,
    'icon': './assets/images/icon-verbal.svg',
  },
  {
    'category': 'Visual',
    'score': 72,
    'icon': './assets/images/icon-visual.svg',
  },
]

const summaryTable = document.querySelector('table')
const resultElement = document.querySelector('.score')

function calculateScore() {
  const totalScore = data.reduce((acc, category) => acc + category.score, 0)
  return Math.round(totalScore / data.length)
}

function renderScore() {
  const pElement = document.createElement('p')
  pElement.textContent = 'of 100'
  resultElement.textContent = calculateScore()
  resultElement.appendChild(pElement)
}

function renderSummaryTable() {
  data.map((category) => {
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

renderSummaryTable()
renderScore()
