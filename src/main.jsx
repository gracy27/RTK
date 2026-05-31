import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import App, { router } from './App.jsx'
import { Provider } from 'react-redux'
import { store } from '../store.js'
import { RouterProvider } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  
      <RouterProvider router={router} />
   
  </StrictMode>
)
