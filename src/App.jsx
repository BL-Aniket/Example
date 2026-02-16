import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import HomePage from './pages/HomePage'
import ErrorPage from "./pages/ErrorPage"
import RootLayout from './pages/RootLayout'
import AboutUS from './pages/AboutUS'
import ContactUS from './pages/ContactUS'
import Login from './pages/Login'

import './App.css'

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <HomePage />
        },
        {
          path: "about",
          element: <AboutUS />
        },
        {
          path: "contact",
          element: <ContactUS />
        },
        {
          path: "login",
          element: <Login />
        },
      ]
    }
  ])

  return (
    <RouterProvider router={router}></RouterProvider>
  )
}

export default App
