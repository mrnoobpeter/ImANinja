import './style.css'
import React, { useState } from 'react'
import data from './assets/ninjas.json'

const main = () => {

  const [Number, setNumber] = useState(0);

  const increment = () => {
    setNumber((prev) => (prev + 1) % data.ninjas.length);
  }

  const decrement = () => {
    setNumber((prev) => (prev - 1 + data.ninjas.length) % data.ninjas.length);
  }

  return (
      <div className="layout-grid">
        <h1 className="title bebas-neue-regular"><span className='accent'>I'm</span> a ninja</h1>
        <img className="hero-image" src='/little_substance.png'></img>
        <h2 className="subtitle bebas-neue-regular">{data.ninjas[Number].title}</h2>
        <p className='description roboto-regular'>{data.ninjas[Number].text}</p>
        
        <div className='counter'>
          <span className='counter-number bebas-neue-regular'><b className='accent'>0</b>{Number + 1}</span>
          <div className='buttons'>
            <button className='btn' onClick={decrement}>{"<"}</button>
            <button className='btn' onClick={increment}>{">"}</button>
          </div>
        </div>
      </div>

  )
}

export default main

import { createRoot } from 'react-dom/client'

const _app = document.getElementById('app')
if (_app) {
  createRoot(_app).render(React.createElement(main))
}