import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Components/Root/Root.jsx';
import Header from './Components/Header/Header.jsx';
import Mobile from './Components/Mobile/Mobile.jsx';
import Laptop from './Components/Laptop/Laptop.jsx';
import Home from './Components/Home/Home.jsx';

const router = createBrowserRouter ([
  {
    path:"/",
    Component:Root,
    children:[
      {index:true, Component:Home},
      {path:"mobile", Component:Mobile},
      {path:"laptop", Component:Laptop}
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
)
