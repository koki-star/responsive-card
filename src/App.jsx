import { useEffect, useState } from 'react'
import './App.css'

const MOBILE_BREAKPOINT = 768
const MAX_PREVIEW_WIDTH = 1440

function getWindowSize() {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  }
}

function App() {
  const [windowSize, setWindowSize] = useState(() => getWindowSize())

  useEffect(() => {
    function handleResize() {
      setWindowSize(getWindowSize())
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const isMobile = windowSize.width < MOBILE_BREAKPOINT
  const layoutMode = isMobile ? 'Mobile' : 'Desktop'
  const widthProgress = Math.min(windowSize.width / MAX_PREVIEW_WIDTH, 1)
  const breakpointProgress = MOBILE_BREAKPOINT / MAX_PREVIEW_WIDTH
  const distanceFromBreakpoint = Math.abs(windowSize.width - MOBILE_BREAKPOINT)

  let statusLabel = 'Desktop test ready'
  let statusTone = 'calm'

  if (windowSize.width < 360) {
    statusLabel = 'Edge case: very narrow width'
    statusTone = 'warning'
  } else if (windowSize.width < MOBILE_BREAKPOINT) {
    statusLabel = 'Normal case: mobile layout'
  } else if (windowSize.width < 900) {
    statusLabel = 'Normal case: tablet or medium width'
  } else if (windowSize.width > 1200) {
    statusLabel = 'Edge case: very wide screen'
    statusTone = 'wide'
  }

  if (windowSize.width === 767 || windowSize.width === 768) {
    statusLabel = 'Edge case: breakpoint boundary'
    statusTone = 'focus'
  }

  const stats = [
    { label: 'Width', value: `${windowSize.width.toLocaleString()}px` },
    { label: 'Height', value: `${windowSize.height.toLocaleString()}px` },
    { label: 'Breakpoint', value: `${MOBILE_BREAKPOINT}px` },
  ]

  return (
    <main className={`app-shell ${isMobile ? 'mobile' : 'desktop'}`}>
      <section className="card" aria-label="Responsive card demo">
        <div className="card-topbar">
          <p className="eyebrow">Responsive card</p>
          <p className="live-indicator" aria-label="Live viewport tracking">
            <span className="live-dot" />
            Live resize
          </p>
        </div>

        <div className="card-header">
          <div>
            <h1>Window size tracker</h1>
            <p className="summary">
              Resize the browser to watch the card adapt in real time, with a
              cleaner read on the current viewport and where the layout switches.
            </p>
          </div>
          <span className="mode-pill">{layoutMode} Mode</span>
        </div>

        <div className="stats-grid">
          {stats.map((stat) => (
            <article className="stat-box" key={stat.label}>
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value}</p>
            </article>
          ))}
        </div>

        <div className={`status-panel ${statusTone}`}>
          <div>
            <p className="status-label">Current status</p>
            <p className="status-value">{statusLabel}</p>
          </div>
          <p className="status-note">
            Layout switches at {MOBILE_BREAKPOINT}px. Mobile stacks content and
            desktop spreads it across the card.
          </p>
        </div>

        <section className="preview-panel" aria-label="Viewport preview">
          <div className="preview-header">
            <div>
              <p className="preview-label">Viewport preview</p>
              <p className="preview-title">
                {distanceFromBreakpoint === 0
                  ? 'Right on the breakpoint'
                  : `${distanceFromBreakpoint}px from the layout switch`}
              </p>
            </div>
            <p className="preview-meta">Scale: 0 to {MAX_PREVIEW_WIDTH}px</p>
          </div>

          <div className="preview-track" aria-hidden="true">
            <div
              className="preview-breakpoint"
              style={{ left: `${breakpointProgress * 100}%` }}
            >
              <span>{MOBILE_BREAKPOINT}px</span>
            </div>
            <div
              className="preview-fill"
              style={{ width: `${widthProgress * 100}%` }}
            />
            <div
              className="preview-marker"
              style={{ left: `${widthProgress * 100}%` }}
            />
          </div>

          <div className="preview-legend">
            <p>Mobile stacks content before the breakpoint.</p>
            <p>Desktop spreads content after the breakpoint.</p>
          </div>
        </section>
      </section>
    </main>
  )
}

export default App
