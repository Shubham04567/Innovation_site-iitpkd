import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Route, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import './index.css'
import Home from './Component/Home/Home.jsx'


const router = createBrowserRouter([
  {
    path : "/",
    element: <Layout/>,
    children: [
      {
        path: "",
        element: <Home/>
      },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
