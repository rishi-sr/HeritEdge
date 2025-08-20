import React, { useEffect } from 'react'
import './sliderfest.scss'
import Navbar from '../../../navbar/Navbar'

const SliderFest = () => {

    useEffect(() => {
        const next = document.querySelector('.next')
        const prev = document.querySelector('.prev')
    
        const handleNext = () => {
          const items = document.querySelectorAll('.item')
          if (items.length > 0) {
            document.querySelector('.slide').appendChild(items[0])
          }
        }
    
        const handlePrev = () => {
          const items = document.querySelectorAll('.item')
          if (items.length > 0) {
            document.querySelector('.slide').prepend(items[items.length - 1])
          }
        }
    
        next?.addEventListener('click', handleNext)
        prev?.addEventListener('click', handlePrev)
        return () => {
      next?.removeEventListener('click', handleNext)
      prev?.removeEventListener('click', handlePrev)
    }
  }, [])

  const festImages = [
    {
    fest: 'Phool waalon ki-Sair',
    img: '/delhi/festival/Phool2.jpg',
    about: 'Phool Waalon Ki Sair is a historic floral festival celebrated in Delhi, symbolizing communal harmony. It features a grand procession, floral tributes at religious sites, and traditional cultural performances.',
    link: '/phool-waalon-ki-sair'
  },
  {
    fest: 'International Mango festival',
    img: '/delhi/festival/mango3.jpg',
    about: 'The International Mango Festival in Delhi showcases over 500 varieties of mangoes from across India. Visitors enjoy tastings, contests, and cultural programs dedicated to the "King of Fruits."',
    link: '/international-mango-festival'
  },
  {
    fest: 'Diwali',
    img: '/delhi/festival/diwali2.jpg',
    about: 'Diwali, the Festival of Lights, is widely celebrated in Delhi with illuminated homes, vibrant markets, fireworks, and cultural performances, symbolizing the triumph of light over darkness.',
    link: '/diwali'
  },
  {
    fest: 'Holi',
    img: '/delhi/festival/holi2.jpg',
    about: 'Holi is the festival of colors celebrated in Delhi with joy and enthusiasm. People smear colors, dance to music, and enjoy festive sweets like gujiya and thandai.',
    link: '/holi'
  },
  {
    fest: 'Navratri',
    img: '/delhi/festival/navratri3.jpg',
    about: 'Navratri is a nine-night Hindu festival celebrated with fasting, devotional songs, and dance forms like Garba and Dandiya. In Delhi, communities come together for prayers and festive gatherings.',
    link: '/navratri'
  }
  ]

  return (
    <>
        <Navbar />
      <div className="container">
        <div className="cont">
          <div className="slide">
            {festImages.map((img, idx) => (
              <div
                key={idx}
                className="item"
                style={{ backgroundImage: `url(${img.img})` }}
              >
                <div className="content">
                  <div className="name">{img.fest}</div>
                  <div className="des">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis atque aut, quaerat nesciunt repellat quam?
                  </div>
                  <button>See More</button>
                </div>
              </div>
            ))}
          </div>

          <div className="button">
            <button className="prev">
              <i className="fa-regular fa-circle-left"></i>
            </button>
            <button className="next">
              <i className="fa-regular fa-circle-right"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default SliderFest
