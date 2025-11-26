import React from 'react'
import { useSearchParams } from 'react-router-dom'

const Home = () => {

    
  return (
    <div>
        <h1>HOME {window.localStorage.getItem('nick')}</h1>
    </div>
  )
}

export default Home