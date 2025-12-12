import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import routes from './routes/mainRoute';

const browserRoutes = createBrowserRouter([routes])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={browserRoutes} />
  </StrictMode>,
)
