import React from 'react'
import Home from './pages/Home'
import { Overlay } from './components/Overlay'
import './index.css'

const App = () => {
  return (
    <div className='w-full h-full'>
      <Home/>
      <Overlay/>
    </div>
  )
}

export default App