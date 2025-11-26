import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './component/Home'
import Login from './component/Login'
import Join from './component/Join'
import { Route, Routes } from 'react-router-dom'
import Board from './component/Board'
import BoardEdit from './component/BoardEdit'

function App() {

  return (
    <>
      <Routes>
        <Route path='/join' element={<Join />} />
        <Route path='/login' element={<Login />} />
        <Route path='/' element={<Home />} />
        <Route path='/board' element={<Board/>}/>
        <Route path='/boardedit' element={<BoardEdit/>} />
      </Routes>
    </>
  )
}

export default App
