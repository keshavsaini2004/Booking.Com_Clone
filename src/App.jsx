import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar/Navbar'
import Main from './Section/Main'
import Footer from './Footer/Footer'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import List from './List/List'




function App() {
     let routes =  createBrowserRouter([
      {
        path:"/",
        element:<Main/>
      },
      {
        path:"/list/:loc",
        element:<List/>
      }
     ])
  return (
    <>
      {/* <Navbar/> */}
      {/* <Main/> */}
      {/* <Footer/> */}
      <RouterProvider router={routes}/>
  
    </>
  )
}

export default App
