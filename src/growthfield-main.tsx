import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './theme/ThemeProvider'
import { Offerings } from '@/ui/Offerings'
import { ThemeToggle } from '@/ui/ThemeToggle'
import { ProgressProvider } from '@/progress/ProgressProvider'
import './styles/index.css'

/**
 * Standalone growth-field page. The top is the growth-field widget itself, in
 * its `explore` beat — the one beat that hands the figure over: specimen select,
 * the five modes, density and vector-scale pickers, Reset, orbit and zoom (the
 * same view the `?researcher` escape hatch opens). Below it, the Plant Growth
 * Fields offering explains what the reader is looking at, step by step.
 */
const GrowthFieldView = lazy(() => import('@/evidence/views/plant-growth/GrowthFieldView'))

const container = document.getElementById('root')
if (!container) throw new Error('#root not found')
createRoot(container).render(
  <StrictMode>
    <ThemeProvider>
      {/* The growth-field figures read scroll progress, so the page needs the provider. */}
      <ProgressProvider
        trailing={
          <div className="growth-page">
            <Offerings only="plant-growth-fields" />
            <ThemeToggle />
          </div>
        }
      >
        <section className="growth-widget" aria-label="Interactive growth field">
          <p className="growth-page__back">
            <a href="/">Shape Growth</a>
          </p>
          <header className="growth-widget__head">
            <h1 className="offering__title">Plant Growth Fields</h1>
            <p className="offering__lede">
              Two scans of one plant, registered to estimate how every point moved between them. Pick a plant and a
              view, then drag to turn it.
            </p>
          </header>
          <div className="growth-widget__frame">
            <Suspense fallback={<p className="growth-widget__loading">Loading the growth field…</p>}>
              <GrowthFieldView active beat="explore" />
            </Suspense>
          </div>
        </section>
      </ProgressProvider>
    </ThemeProvider>
  </StrictMode>,
)
