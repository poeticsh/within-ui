import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { App } from './App'

const DevAgentation = import.meta.env.DEV
  ? lazy(() => import('agentation').then((m) => ({ default: m.Agentation })))
  : null

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    {DevAgentation && (
      <Suspense fallback={null}>
        <DevAgentation endpoint="http://localhost:4747" appName="poetic-ui" useHashLocation />
      </Suspense>
    )}
  </StrictMode>,
)
