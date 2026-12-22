import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import LashBeauty from './LashBeauty'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/lash-beauty/*" element={<LashBeauty />} />
        <Route path="*" element={<Navigate to="/lash-beauty" replace />} />
      </Routes>
    </HashRouter>
  </StrictMode>,
)
