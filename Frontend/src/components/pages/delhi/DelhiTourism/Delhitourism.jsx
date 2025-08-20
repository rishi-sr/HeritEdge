import React, {useRef} from 'react'
import './delhitourism.scss'
import Footer from '../../home/wrapper/footer/Footer'
import { Link } from 'react-router-dom'
import SliderTourism from './slider-tourism/SliderTourism';
import BackToTop from '../../backtotop/BackToTop';

const data = [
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
  },
  {
    place: 'Chandni Chowk',
    img: '/delhi/tourism/cc.jpg',
    about: 'Chandni Chowk is one of the oldest and busiest markets in Old Delhi, famous for its street food, traditional Indian garments, jewelry, and historic sites.',
    link: '/chandni-chowk'
  },
  {
    place: 'Delhi Haat',
    img: '/delhi/tourism/dh.jpg',
    about: 'Delhi Haat is a handicraft and food bazaar that brings together the arts, crafts, and cuisines from various states of India in an open-air setting.',
    link: '/delhi-haat'
  }
];


  const Delhitourism = () => {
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
      <SliderTourism/>
      <BackToTop/>
      <div className="header">
        <div className="heading">
          <h1>Explore the Tourism</h1>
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
    )
  }

  export default Delhitourism
