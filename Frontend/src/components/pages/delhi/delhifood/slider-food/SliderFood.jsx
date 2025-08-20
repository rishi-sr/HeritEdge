import React, { useEffect } from 'react'
import './sliderfood.scss'
import Navbar from '../../../navbar/Navbar'

const SliderFood = () => {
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

  const foodImages = [
    {
      food: 'Chhole Bhature',
      img: '/delhi/food/chhole.jpg',
      about: 'Chhole Bhature is a popular dish from northern India, often enjoyed as a breakfast or a full meal. It consists of chole (spicy chickpea curry) and bhature (deep-fried, soft, and fluffy bread). Frequently served with sliced onions, pickled carrots, green chutney, or tangy achaar, it pairs well with a glass of chilled lassi.',
      link: '/chhole-bhature'
    },
    { 
      food: 'Parathas',
      img: '/delhi/food/parantha.jpg',
      about: 'Paratha is a popular flatbread from the Indian subcontinent, widely enjoyed across various regions. Made from wheat flour and often stuffed with vegetables, spices, or other fillings, it is a versatile and flavorful delicacy.',
      link: '/parathas'
    },
    {
      food: 'Butter Chicken',
      img: '/delhi/food/ButterChicken.jpg',
      about: 'Butter Chicken is a rich and flavorful curry made with tender chicken cooked in a spiced tomato and buttery sauce. Known for its creamy texture and mild yet aromatic taste, it is best enjoyed with naan, roti, or steamed rice.',
      link: '/butter-chicken'
    },
    {
      food: 'Kebabs & Rolls',
      img: '/delhi/food/kebab.jpg',
      about: 'Kebabs and rolls are beloved Indian street foods, offering a smoky, spicy, and juicy taste. Kebabs are marinated meats grilled over charcoal, while rolls wrap these flavorful kebabs in soft rotis or parathas with onions and mint chutney.',
      link: '/kebabs-rolls'
    },
    {
      food: 'Gol Gappe',
      img: '/delhi/food/golgappe.jpg',
      about: 'Gol Gappe, also known as Pani Puri or Puchka, are crispy, hollow puris filled with spiced mashed potatoes or chickpeas and tangy flavored water. A perfect balance of sweet, sour, and spicy flavors makes them a favorite street food.',
      link: '/gol-gappe'
    },
    {
      food: 'Dahi Bhalla',
      img: '/delhi/food/Dahi.jpg',
      about: 'Dahi Bhalla is a North Indian street food delicacy made with soft lentil dumplings soaked in creamy yogurt and topped with tamarind chutney, mint chutney, and spices, offering a refreshing and flavorful experience.',
      link: '/dahi-bhalla'
    },
  ]

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="cont">
          <div className="slide">
            {foodImages.map((img, idx) => (
              <div
                key={idx}
                className="item"
                style={{ backgroundImage: `url(${img.img})` }}
              >
                <div className="content">
                  <div className="name">{img.food}</div>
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

export default SliderFood
