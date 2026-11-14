import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// ===== Step 2. 라우트와 레이아웃 =====
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
