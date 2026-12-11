import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './theme/ThemeProvider'
import { Offerings } from '@/ui/Offerings'
import { ThemeToggle } from '@/ui/ThemeToggle'
import { ProgressProvider } from '@/progress/ProgressProvider'
import './styles/index.css'

/** Standalone page: the Plant Growth Fields offering on its own, with its interactive figures. */
const container = document.getElementById('root')
if (!container) throw new Error('#root not found')
createRoot(container).render(
  <StrictMode>
    <ThemeProvider>
      {/* The growth-field figures read scroll progress, so the page needs the provider; the
          reconstruction slot is just the back link, and the offering sits in `trailing`. */}
      <ProgressProvider
        trailing={
          <div className="growth-page">
            <Offerings only="plant-growth-fields" />
            <ThemeToggle />
          </div>
        }
      >
        <p className="growth-page__back">
          <a href="/">Shape Growth</a>
        </p>
      </ProgressProvider>
    </ThemeProvider>
  </StrictMode>,
)
