import { useEffect, useRef, useState } from 'react'
import { COLS, ROWS, chooseColumn, drop, emptyBoard, isFull, landingRow, puzzleBoard, winningLine } from './game.js'

const P = 100
const R = 40
const x = (c) => c * P + P / 2
const y = (r) => (r + 1) * P + P / 2 // the first row of space is where a disc is held before it drops
const cells = Array.from({ length: COLS * ROWS }, (_, i) => [i % COLS, Math.floor(i / COLS)])

function Disc({ cx, cy, player, ...rest }) {
  return (
    <g className={player === 1 ? 'disc red' : 'disc yellow'} {...rest}>
      <circle cx={cx} cy={cy} r={R + 2} />
      <circle className="disc-rim" cx={cx} cy={cy} r={R * 0.78} />
    </g>
  )
}

export default function Board({ t }) {
  const [board, setBoard] = useState(puzzleBoard)
  const [opening, setOpening] = useState(true)
  const [turn, setTurn] = useState(1)
  const [held, setHeld] = useState(null)
  const timer = useRef(0)

  const line = winningLine(board)
  const over = Boolean(line) || isFull(board)
  const started = board.some(Boolean)
  const status = line
    ? (board[line[0]] === 1 ? t.win : t.lose)
    
    : over ? t.draw : opening ? t.puzzle : !started ? t.start : turn === 1 ? t.yours : t.thinking

  useEffect(() => {
    if (turn !== 2 || over) return
    timer.current = setTimeout(() => {
      setBoard((b) => drop(b, chooseColumn(b), 2) ?? b)
      setTurn(1)
    }, 650)
    return () => clearTimeout(timer.current)
  }, [turn, over])

  const play = (col) => {
    if (turn !== 1 || over) return
    const next = drop(board, col, 1)
    if (!next) return
    setOpening(false)
    setBoard(next)
    setTurn(2)
  }

  const reset = () => { setOpening(false); setBoard(emptyBoard()); setTurn(1) }

  return (
    <div className="game" role="group" aria-label={t.label}>
      <div className="game-board" onPointerLeave={() => setHeld(null)}>
        <svg viewBox={`0 0 ${COLS * P} ${(ROWS + 1) * P}`} aria-hidden="true">
          <defs>
            <clipPath id="holes">{cells.map(([c, r]) => <circle key={`${c}-${r}`} cx={x(c)} cy={y(r)} r={R} />)}</clipPath>
          </defs>
          {held !== null && turn === 1 && !over && landingRow(board, held) >= 0 && <Disc cx={x(held)} cy={P / 2} player={1} />}
          {cells.map(([c, r]) => <circle className="hole" key={`${c}-${r}`} cx={x(c)} cy={y(r)} r={R} />)}
          <g clipPath="url(#holes)">
            {cells.map(([c, r], i) => board[i] !== 0 && (
              <g className="falling" key={i} style={{ '--from': `${-(r + 1) * P}px`, '--time': `${0.22 + r * 0.055}s`, '--wait': opening ? `${0.3 + c * 0.09 + (ROWS - 1 - r) * 0.12}s` : '0s' }}>
                <Disc cx={x(c)} cy={y(r)} player={board[i]} />
              </g>
            ))}
          </g>
          {line?.map((i, n) => <circle className="win-ring" key={i} style={{ '--n': n }} cx={x(i % COLS)} cy={y(Math.floor(i / COLS))} r={R} />)}
        </svg>
        <div className="game-columns">
          {Array.from({ length: COLS }, (_, c) => (
            <button key={c} type="button" aria-label={t.column(c + 1)} aria-disabled={over || turn !== 1 || landingRow(board, c) < 0}
              onClick={() => play(c)} onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(c)} onFocus={() => setHeld(c)} onBlur={() => setHeld(null)} />
          ))}
        </div>
      </div>
      <div className="game-bar">
        <p className="game-status" role="status">{status}</p>
        <button type="button" className="text-button" onClick={reset} disabled={!started}>{t.reset}</button>
      </div>
      <p className="game-note">
        {t.note[0]}<a href="https://github.com/Sintsun/Connect-4-CPP">C++</a>{t.note[1]}<a href="https://github.com/Sintsun/Connect-4-Java">Java</a>{t.note[2]}
      </p>
    </div>
  )
}
