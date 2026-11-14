import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import CartProvider from './context/CartProvider.tsx'

// ===== Step 2. BrowserRouter로 앱 감싸기 =====
// BrowserRouter가 브라우저 주소창을 지켜보다가, 주소가 바뀌면 App에 알려 줘요.
// ===== Step 15. Provider로 감싸고 props 걷어 내기 =====
// CartProvider 안에 있는 모든 컴포넌트가 useCart()로 장바구니를 꺼내 쓸 수 있어요.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)
