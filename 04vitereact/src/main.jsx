import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Chai from './akil'

let createElemnet=React.createElement(
    'button',
   {className:''},
    'visit google',
)
createRoot(document.getElementById('root')).render(
  
    createElemnet
 
)
