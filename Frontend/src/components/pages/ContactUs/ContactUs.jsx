import React from 'react'
import Navbar from '../navbar/Navbar'
import Footer from '../home/wrapper/footer/Footer'
// import './contactus.scss';
import BackToTop from '../backtotop/BackToTop'

const ContactUs = () => {
  

  return (
    <>
    <Navbar/>
    <BackToTop/>
    <div className="body">
        
        <div className="wheelleft">
          <img src="/png/wheel.png" alt="Left Wheel" />
        </div>
        <div className="box">
          <div className="head">
            <h2>Contact Us</h2>
          </div>
        <div className="text">
          <input
            type="text"
            placeholder="Your name"
            name="name"
            className="focus:outline-none focus:ring relative w-full px-3 py-3 text-sm text-gray-600 placeholder-gray-400 bg-white border-0 rounded shadow outline-none"
            required
          />
        </div>
        <div className="email">
          <input
            type="email"
            placeholder="Email"
            name="email"
            className="focus:outline-none focus:ring relative w-full px-3 py-3 text-sm text-gray-600 placeholder-gray-400 bg-white border-0 rounded shadow outline-none"
            required
          />
        </div>
        <div className="message">
          <textarea
            placeholder="Your message"
            name="message"
            className="focus:outline-none focus:ring relative w-full px-3 py-3 text-sm text-gray-600 placeholder-gray-400 bg-white border-0 rounded shadow outline-none"
            required
          />
        </div>
        <div className="btn">
          <button
            className="active:bg-blue-600 hover:shadow-lg focus:outline-none px-6 py-3 mb-1 mr-1 text-sm font-bold text-white uppercase transition-all duration-150 ease-linear bg-blue-500 rounded shadow outline-none"
            type="submit"
          >
            Send a message
          </button>
        </div>
        </div>
        <div className="wheelright">
          <img src="/png/wheel.png" alt="Right Wheel" />
        </div>
      </div>
    <Footer/>
    </>
  )
}

export default ContactUs
