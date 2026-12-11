import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { ThemeProvider } from './theme/ThemeProvider'
import './styles/index.css'

/** The dev page: the main page with the imaging hardware first in the evidence (01), then reconstruction (02) and growth fields (03). */
const container = document.getElementById('root')
if (!container) throw new Error('#root not found')
createRoot(container).render(
  <StrictMode>
    <ThemeProvider>
      <App variant="dev" />
    </ThemeProvider>
  </StrictMode>,
)
