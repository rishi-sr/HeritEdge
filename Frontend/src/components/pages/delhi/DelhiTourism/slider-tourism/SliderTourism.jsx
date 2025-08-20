import React, { useEffect } from 'react'
import './sliderTourism.scss'
import Navbar from '../../../navbar/Navbar'

const SliderTourism = () => {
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

    // Cleanup to avoid memory leaks
    return () => {
      next?.removeEventListener('click', handleNext)
      prev?.removeEventListener('click', handlePrev)
    }
  }, [])

  const TourImages = [
    {
    place: 'Red Fort',
    img: '/delhi/tourism/redfort.jpg',
    about: 'The Red Fort is a historic fort in Delhi, symbolizing India’s rich past and the site of the Prime Minister’s Independence Day speech. Built by Shah Jahan in the 17th century, it is a UNESCO World Heritage Site.',
    link: '/red-fort'
  },
  {
    place: 'Connaught Place',
    img: '/delhi/tourism/cp.jpg',
    about: 'Connaught Place, often abbreviated as CP, is a central business district in Delhi known for its Georgian-style architecture, shopping arcades, restaurants, and vibrant nightlife.',
    link: '/connaught-place'
  },
  {
    place: 'Qutub Minar',
    img: '/delhi/tourism/qm.jpg',
    about: 'The Qutub Minar is a towering 73-meter high minaret built in 1193. It is a UNESCO World Heritage Site and an iconic symbol of Indo-Islamic architecture.',
    link: '/qutub-minar'
  },
  {
    place: 'Rashtrapati Bhavan',
    img: '/delhi/tourism/rb.jpg',
    about: 'Rashtrapati Bhavan is the official residence of the President of India. This architectural marvel features vast Mughal gardens, grand halls, and colonial-era design.',
    link: '/rashtrapati-bhavan'
  },
  {
    place: 'Sarojini Nagar Market',
    img: '/delhi/tourism/sjm.jpg',
    about: 'Sarojini Nagar Market is one of Delhi’s most popular street shopping destinations, known for trendy clothes, accessories, and affordable prices.',
    link: '/sarojini-nagar-market'
  },
  {
    place: 'Bangla Sahib Gurudwara',
    img: '/delhi/tourism/bsg1.jpg',
    about: 'Gurudwara Bangla Sahib is a prominent Sikh house of worship in Delhi, renowned for its spiritual ambiance, community kitchen (langar), and serene holy pond.',
    link: '/bangla-sahib-gurudwara'
  }
  ]

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="cont">
          <div className="slide">
            {TourImages.map((img, idx) => (
              <div
                key={idx}
                className="item"
                style={{ backgroundImage: `url(${img.img})` }}
              >
                <div className="content">
                  <div className="name">{img.place}</div>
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

export default SliderTourism
