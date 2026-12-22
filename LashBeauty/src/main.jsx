import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LashBeauty from './LashBeauty'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LashBeauty />
  </StrictMode>,
)
