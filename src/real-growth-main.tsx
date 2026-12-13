import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './theme/ThemeProvider'
import { ProgressProvider } from '@/progress/ProgressProvider'
import './styles/index.css'

/** real_growth.html: the growth-field widget alone, filling the window (the "Explore real growth fields" link on the main page). */
const GrowthFieldView = lazy(() => import('@/evidence/views/plant-growth/GrowthFieldView'))

const container = document.getElementById('root')
if (!container) throw new Error('#root not found')
createRoot(container).render(
  <StrictMode>
    <ThemeProvider>
      <ProgressProvider trailing={null}>
        <section className="growth-widget growth-widget--solo" style={{ maxWidth: "none", padding: 0 }} aria-label="Interactive growth field">
          <div className="growth-widget__frame" style={{ height: '100dvh', border: 0 }}>
            <Suspense fallback={<p className="growth-widget__loading">Loading the growth field…</p>}>
              <GrowthFieldView active beat="explore" />
            </Suspense>
          </div>
        </section>
      </ProgressProvider>
    </ThemeProvider>
  </StrictMode>,
)
