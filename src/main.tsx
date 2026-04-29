import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import { TestStatusProvider } from './contexts/TestStatusContext'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <TestStatusProvider>
        <App />
      </TestStatusProvider>
    </BrowserRouter>
  </StrictMode>,
)
