import React from 'react';
import "./slider.scss";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from 'react-router-dom';

const data = [
    { state: 'Delhi', img: 'map/1.jpg', about: 'Delhi celebrates Diwali with grand fireworks, beautifully lit streets, and cultural performances at India Gate.', link: '/delhi-festival' },
    { state: 'Bihar', img: 'map/2.jpg', about: 'Bihar is known for Chhath Puja, a grand festival dedicated to the Sun God, celebrated with immense devotion along riverbanks.' },
    { state: 'Andhra Pradesh', img: 'map/3.jpg', about: 'Andhra Pradesh celebrates Ugadi as the New Year, marked by special rituals, festive meals, and cultural performances.' },
    { state: 'Arunachal Pradesh', img: 'map/4.jpg', about: 'Arunachal Pradesh celebrates Losar, the Tibetan New Year, with traditional dances, feasts, and vibrant processions.' },
    { state: 'Assam', img: 'map/5.jpg', about: 'Assam is famous for Bihu, a harvest festival filled with traditional dances, music, and feasting.' },
    { state: 'Chhattisgarh', img: 'map/6.jpg', about: 'Bastar Dussehra in Chhattisgarh is a unique 75-day-long festival celebrated with tribal rituals and processions.' },
    { state: 'Goa', img: 'map/7.jpg', about: 'Goa’s Carnival is a grand festival with colorful parades, music, dance, and street performances before Lent.' },
    { state: 'Gujarat', img: 'map/8.jpg', about: 'Gujarat is famous for Navratri, a nine-night festival of Garba dance, music, and devotion to Goddess Durga.' },
    { state: 'Haryana', img: 'map/9.jpg', about: 'Haryana celebrates Teej with swings, folk music, and festive feasts, marking the arrival of monsoon.' },
    { state: 'Himachal Pradesh', img: 'map/10.jpg', about: 'Kullu Dussehra in Himachal Pradesh is a week-long celebration with processions of deities, folk performances, and fairs.' },
    { state: 'Jharkhand', img: 'map/11.jpg', about: 'Sarhul is a tribal festival in Jharkhand that celebrates nature, marked by traditional songs, dances, and rituals.' },
    { state: 'Karnataka', img: 'map/12.jpg', about: 'Mysuru Dasara is Karnataka’s grand festival, featuring royal processions, cultural events, and illuminated palaces.' },
    { state: 'Kerala', img: 'map/13.jpg', about: 'Onam is Kerala’s grand festival, celebrated with boat races, floral decorations, and a grand feast called Onasadya.' },
    { state: 'Madhya Pradesh', img: 'map/14.jpg', about: 'Khajuraho Dance Festival in Madhya Pradesh showcases India’s finest classical dance performances against ancient temples.' },
    { state: 'Maharashtra', img: 'map/15.jpg', about: 'Ganesh Chaturthi is Maharashtra’s biggest festival, with grand processions, idol immersions, and vibrant street celebrations.' },
    { state: 'Manipur', img: 'map/16.jpg', about: 'Manipur celebrates Lai Haraoba, a traditional festival dedicated to local deities with elaborate rituals and dances.' },
    { state: 'Meghalaya', img: 'map/17.jpg', about: 'Wangala Festival in Meghalaya is a harvest festival of the Garo tribe, featuring drumming, dancing, and feasting.' },
    { state: 'Mizoram', img: 'map/18.jpg', about: 'Chapchar Kut is Mizoram’s spring festival, celebrated with folk dances, bamboo dances, and community feasts.' },
    { state: 'Nagaland', img: 'map/19.jpg', about: 'Hornbill Festival in Nagaland is a grand celebration of tribal culture, with traditional music, dance, and crafts.' },
    { state: 'Odisha', img: 'map/20.jpg', about: 'Rath Yatra in Odisha is a massive chariot festival in Puri, dedicated to Lord Jagannath, attracting devotees worldwide.' },
    { state: 'Punjab', img: 'map/21.jpg', about: 'Baisakhi in Punjab is a harvest festival celebrated with energetic Bhangra dance, fairs, and festive meals.' },
    { state: 'Rajasthan', img: 'map/22.jpg', about: 'Pushkar Camel Fair in Rajasthan is a vibrant cultural event with camel trading, folk music, and competitions.' },
    { state: 'Sikkim', img: 'map/23.jpg', about: 'Pang Lhabsol in Sikkim is a festival honoring the sacred Mount Kanchenjunga with colorful dances and rituals.' },
    { state: 'Tamil Nadu', img: 'map/24.jpg', about: 'Pongal is Tamil Nadu’s harvest festival, celebrated with special rice dishes, bonfires, and cattle processions.' },
    { state: 'Telangana', img: 'map/25.jpg', about: 'Bathukamma in Telangana is a floral festival where women create colorful flower arrangements and celebrate with dance.' },
    { state: 'Tripura', img: 'map/26.jpg', about: 'Garia Puja in Tripura is a tribal festival dedicated to the deity Garia, with bamboo dances and traditional rituals.' },
    { state: 'Uttarakhand', img: 'map/27.jpg', about: 'Kumbh Mela in Uttarakhand is the world’s largest religious gathering, where millions take a holy dip in the Ganges.' },
    { state: 'Uttar Pradesh', img: 'map/28.jpg', about: 'Ram Navami in Uttar Pradesh is celebrated in Ayodhya with grand processions, prayers, and religious gatherings.' },
    { state: 'West Bengal', img: 'map/29.jpg', about: 'Durga Puja in West Bengal is a grand festival of artistic idols, cultural performances, and vibrant street celebrations.' }
];



const Sliderapp = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 768, 
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };

    return (
        <div className="slider-container">
            <div className="card">
                <Slider {...settings}>
                    {data.map((d, index) => (
                        <div className="Info" key={index}>
                            <div className="Info1">
                                <img src={d.img} alt={d.state} />
                            </div>
                            <div className="details">
                                <p className="detail-text">{d.state}</p>
                                <p>{d.about}</p>
                                <button className="button"><Link to={d.link}>Read More</Link></button>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
};

export default Sliderapp;
