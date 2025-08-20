import React, {useRef} from 'react'
import Navbar from '../../navbar/Navbar'
import './delhifestival.scss'
import { Link } from 'react-router-dom'
import Footer from '../../home/wrapper/footer/Footer'
import SliderFest from './slider-fest/SliderFest'
import BackToTop from '../../backtotop/BackToTop'


const data = [
  {
    place: 'Phool waalon ki-Sair',
    img: '/delhi/festival/Phool2.jpg',
    about: 'Phool Waalon Ki Sair is a historic floral festival celebrated in Delhi, symbolizing communal harmony. It features a grand procession, floral tributes at religious sites, and traditional cultural performances.',
    link: '/phool-waalon-ki-sair'
  },
  {
    place: 'International Mango festival',
    img: '/delhi/festival/mango3.jpg',
    about: 'The International Mango Festival in Delhi showcases over 500 varieties of mangoes from across India. Visitors enjoy tastings, contests, and cultural programs dedicated to the "King of Fruits."',
    link: '/international-mango-festival'
  },
  {
    place: 'Diwali',
    img: '/delhi/festival/diwali2.jpg',
    about: 'Diwali, the Festival of Lights, is widely celebrated in Delhi with illuminated homes, vibrant markets, fireworks, and cultural performances, symbolizing the triumph of light over darkness.',
    link: '/diwali'
  },
  {
    place: 'Holi',
    img: '/delhi/festival/holi2.jpg',
    about: 'Holi is the festival of colors celebrated in Delhi with joy and enthusiasm. People smear colors, dance to music, and enjoy festive sweets like gujiya and thandai.',
    link: '/holi'
  },
  {
    place: 'Navratri',
    img: '/delhi/festival/navratri3.jpg',
    about: 'Navratri is a nine-night Hindu festival celebrated with fasting, devotional songs, and dance forms like Garba and Dandiya. In Delhi, communities come together for prayers and festive gatherings.',
    link: '/navratri'
  },
  {
    place: 'Independence Day',
    img: '/delhi/festival/ind1.jpg',
    about: 'Independence Day in Delhi is marked by the Prime Minister’s address from the Red Fort, patriotic parades, and cultural events celebrating India’s freedom and unity.',
    link: '/independence-day'
  },
  {
    place: 'Republic Day',
    img: '/delhi/festival/rep4.jpg',
    about: 'Republic Day is celebrated with a grand parade on Rajpath in Delhi, showcasing India’s military strength, cultural heritage, and achievements since becoming a republic.',
    link: '/republic-day'
  },
  {
    place: 'Qutub Festival',
    img: '/delhi/festival/qutub5.jpg',
    about: 'The Qutub Festival is a three-day cultural event held at the historic Qutub Minar complex in Delhi, featuring classical music, dance performances, and heritage appreciation.',
    link: '/qutub-festival'
  }
];


const Delhifestival = () => {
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
      <SliderFest/>
      <BackToTop/>

      <div className="header">
        <div className="heading">
          <h1>Explore the Festivals</h1>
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
}

export default Delhifestival
