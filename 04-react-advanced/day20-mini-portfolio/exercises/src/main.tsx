import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// TODO 1. React Router를 쓸 수 있게 <App /> 을 <BrowserRouter> 로 감싸세요. (import도 잊지 마세요)
//   README 가이드 Step 3 / Day 17 Step 2
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
