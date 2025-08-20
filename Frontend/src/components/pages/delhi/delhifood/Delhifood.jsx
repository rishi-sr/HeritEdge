import React, {useRef} from 'react'
import Navbar from '../../navbar/Navbar'
import './delhifood.scss'
import { Link } from 'react-router-dom'
import Footer from '../../home/wrapper/footer/Footer'
import SliderFood from './slider-food/SliderFood'
import BackToTop from '../../backtotop/BackToTop'



const data = [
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
    {
      food: 'Biryani',
      img: '/delhi/food/biryani.jpg',
      about: 'Biryani is a fragrant and flavorful rice dish made by layering basmati rice with marinated meat or vegetables and aromatic spices. Slow-cooked to perfection, it is garnished with fried onions, saffron, and fresh coriander.',
      link: '/biryani'
    },
    {
      food: 'Momos',
      img: '/delhi/food/momos.jpg',
      about: 'Momos are bite-sized dumplings popular in India, filled with minced vegetables, chicken, or paneer, seasoned with ginger, garlic, soy sauce, and spices. Served with spicy chutney, they are a favorite street food.',
      link: '/momos'
    }
]

const Delhifood = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -300 : 300,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <SliderFood />
      <BackToTop/>

      <div className="header">
        <div className="heading">
          <h1>Explore the Taste</h1>
          <div className="horizontal-line"></div>
        </div>

        

        {/* Scrollable Cards */}
        <div className="cards" ref={scrollRef}>
          {data.map((d, index) => (
            <div className="contentbox" key={index}>
              <div className="photo">
                <img src={d.img} alt={d.food} />
              </div>
              <div className="contenttext">
                <p>{d.about}</p>
                <button className="btn-text">
                  <Link to={d.link}>Read More</Link>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slider Buttons */}
        <div className="slider-buttons">
          <button onClick={() => scroll('left')}>{'<'}</button>
          <button onClick={() => scroll('right')}>{'>'}</button>
        </div>
      <Footer />
    </>
  );
};

export default Delhifood;



