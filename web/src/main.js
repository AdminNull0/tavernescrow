import { marked } from 'marked'
import './styles.css'

const RPC = 'https://rpc.onyx.testnets.gno.land'
const PKG = 'gno.land/r/g1jsam9sv0pf5lmv87p2ysaluj3g8f6fpca804lh/tavernescrow/v1'
const GNOWEB = `https://onyx.testnets.gno.land/r/g1jsam9sv0pf5lmv87p2ysaluj3g8f6fpca804lh/tavernescrow/v1`

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="shell">
    <header class="brand">
      <div>
        <h1>TavernEscrow</h1>
        <p>Live guild quest board on Gno.land Onyx — real <code>ugnot</code> escrow, deadline refunds, arbiter disputes, and builder reputation via <code>Render()</code>.</p>
      </div>
      <div class="meta">
        <div>chain <strong>onyx-1</strong></div>
        <div>pkg <strong>${PKG.split('/').slice(-2).join('/')}</strong></div>
      </div>
    </header>

    <section class="flow" aria-label="Quest lifecycle">
      <article class="step"><div class="n">01</div><h2>Create</h2><p>Patron funds a quest with <code>-send</code> ugnot. Bounty locks in the realm.</p></article>
      <article class="step"><div class="n">02</div><h2>Claim &amp; prove</h2><p>Builder claims, submits a proof URL, optional arbiter dispute path.</p></article>
      <article class="step"><div class="n">03</div><h2>Payout</h2><p>Patron approves → builder paid + reputation. Or refund after deadline.</p></article>
    </section>

    <div class="toolbar">
      <button class="primary" id="refresh" type="button">Refresh live board</button>
      <button id="rep" type="button">Reputation view</button>
      <span class="status" id="status" data-tone="busy">Loading…</span>
    </div>

    <section class="panel">
      <h3>gnoweb board (vm/qrender)</h3>
      <div class="board" id="board" aria-live="polite"></div>
    </section>

    <nav class="links">
      <a href="${GNOWEB}" target="_blank" rel="noreferrer">Open on gnoweb</a>
      <a href="${GNOWEB}/reputation" target="_blank" rel="noreferrer">Reputation path</a>
      <a href="https://github.com/AdminNull0/tavernescrow" target="_blank" rel="noreferrer">GitHub</a>
      <a href="https://dorahacks.io/hackathon/gnome-tavern" target="_blank" rel="noreferrer">Gnome Tavern</a>
    </nav>
  </main>
`

const statusEl = document.querySelector('#status')
const boardEl = document.querySelector('#board')
let path = ''

function setStatus(text, tone = '') {
  statusEl.textContent = text
  statusEl.dataset.tone = tone
}

async function qrender(renderPath = '') {
  const data = `${PKG}:${renderPath}`
  const url = `${RPC}/abci_query?path=${encodeURIComponent('vm/qrender')}&data=${encodeURIComponent(data)}&prove=false`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`RPC HTTP ${res.status}`)
  const json = await res.json()
  const b64 = json?.result?.response?.value
  if (!b64) {
    const log = json?.result?.response?.log || json?.error || 'empty qrender'
    throw new Error(String(log))
  }
  // response value is base64 of a quoted/typed gno string — decode then strip wrapper if present
  const raw = atob(b64)
  let md = raw
  const m = raw.match(/^\((.*)string\)$/s)
  if (m) {
    // try JSON-ish unescape of gno string dump
    md = m[1].trim()
    if (md.startsWith('"') && md.endsWith('"')) {
      try {
        md = JSON.parse(md)
      } catch {
        md = md.slice(1, -1).replace(/\\n/g, '\n').replace(/\\"/g, '"')
      }
    }
  }
  return md
}

async function load(renderPath = path) {
  path = renderPath
  setStatus('Fetching Onyx qrender…', 'busy')
  boardEl.innerHTML = '<p class="status" data-tone="busy">Loading live realm state…</p>'
  try {
    const md = await qrender(renderPath)
    boardEl.innerHTML = marked.parse(md)
    setStatus(`Synced · path “${renderPath || '/'}” · ${new Date().toISOString()}`, 'ok')
  } catch (err) {
    boardEl.innerHTML = `<p class="status" data-tone="err">Could not read realm yet. Deploy may still be confirming.<br/><code>${String(err.message || err)}</code></p>`
    setStatus('RPC error', 'err')
  }
}

document.querySelector('#refresh').addEventListener('click', () => load(''))
document.querySelector('#rep').addEventListener('click', () => load('reputation'))
load('')
