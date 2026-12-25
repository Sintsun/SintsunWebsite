// Connect Four rules and a small negamax opponent.
// The board is 42 cells, row 0 at the top. 0 empty, 1 visitor, 2 computer.
export const COLS = 7
export const ROWS = 6
export const DEPTH = 5
const ORDER = [3, 2, 4, 1, 5, 0, 6]

export const emptyBoard = () => new Array(COLS * ROWS).fill(0)

// Shown on arrival: red to move, and column 6 completes a diagonal.
export const puzzleBoard = () => [
  0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 1, 1, 0,
  0, 0, 0, 1, 2, 2, 0,
  0, 2, 1, 2, 2, 1, 0,
]

const LINES = []
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
      const er = r + dr * 3
      const ec = c + dc * 3
      if (er < ROWS && ec >= 0 && ec < COLS) LINES.push([0, 1, 2, 3].map((i) => (r + dr * i) * COLS + c + dc * i))
    }
  }
}

export function landingRow(board, col) {
  for (let r = ROWS - 1; r >= 0; r--) if (!board[r * COLS + col]) return r
  return -1
}

export function drop(board, col, player) {
  const row = landingRow(board, col)
  if (row < 0) return null
  const next = board.slice()
  next[row * COLS + col] = player
  return next
}

export function winningLine(board) {
  return LINES.find(([a, b, c, d]) => board[a] && board[a] === board[b] && board[a] === board[c] && board[a] === board[d]) ?? null
}

export const isFull = (board) => board.every(Boolean)

function evaluate(board, player) {
  let score = 0
  for (const line of LINES) {
    let mine = 0
    let theirs = 0
    for (const i of line) {
      if (board[i] === player) mine++
      else if (board[i]) theirs++
    }
    if (mine && !theirs) score += [0, 1, 6, 30][mine]
    else if (theirs && !mine) score -= [0, 1, 6, 30][theirs]
  }
  return score
}

function search(board, player, depth, alpha, beta) {
  if (winningLine(board)) return -10000 - depth
  if (isFull(board)) return 0
  if (depth === 0) return evaluate(board, player)
  let best = -Infinity
  for (const col of ORDER) {
    const next = drop(board, col, player)
    if (!next) continue
    best = Math.max(best, -search(next, 3 - player, depth - 1, -beta, -alpha))
    alpha = Math.max(alpha, best)
    if (alpha >= beta) break
  }
  return best
}

export function chooseColumn(board, player = 2, depth = DEPTH) {
  let best = -Infinity
  let choice = -1
  for (const col of ORDER) {
    const next = drop(board, col, player)
    if (!next) continue
    const score = -search(next, 3 - player, depth - 1, -Infinity, Infinity)
    if (score > best) { best = score; choice = col }
  }
  return choice
}
