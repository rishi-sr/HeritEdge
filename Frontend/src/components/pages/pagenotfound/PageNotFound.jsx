import React from 'react'
import './pagenotfound.scss'
import Navbar from '../navbar/Navbar'
const PageNotFound = () => {
  return (
    <>
    <Navbar/>
    <div className="container">
      <div className="wheelleft">
          <img src="/png/wheel.png" alt="Left Wheel" />
      </div>
      <div className="notfound">
        <h1>Work in Progress!!</h1>
        <p>"This is a prototype model which highlights the heritedge of Delhi!!"</p>
      </div>

    </div>
    </>
  )
}

export default PageNotFound
