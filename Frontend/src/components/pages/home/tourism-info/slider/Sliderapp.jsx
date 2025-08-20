import React from 'react';
import "./slider.scss";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from 'react-router-dom';

const data = [
    { state: 'Delhi', img: 'map/1.jpg', about: 'Delhi is home to iconic landmarks like the Red Fort, Qutub Minar, India Gate, and bustling markets of Chandni Chowk.', link: '/delhi-tourism' },
    { state: 'Bihar', img: 'map/2.jpg', about: 'Bihar is famous for Bodh Gaya, a UNESCO World Heritage site where Buddha attained enlightenment, and the ancient Nalanda University ruins.', link: '/bihar-tourism' },
    { state: 'Andhra Pradesh', img: 'map/3.jpg', about: 'Andhra Pradesh boasts the magnificent Tirupati Balaji Temple, the historic Charminar, and scenic beaches like Rishikonda.', link: '/andhra-tourism' },
    { state: 'Arunachal Pradesh', img: 'map/4.jpg', about: 'Arunachal Pradesh is known for Tawang Monastery, the stunning Sela Pass, and rich tribal culture.', link: '/arunachal-tourism' },
    { state: 'Assam', img: 'map/5.jpg', about: 'Assam is famous for Kaziranga National Park, home to the one-horned rhinoceros, and the picturesque Majuli Island.', link: '/assam-tourism' },
    { state: 'Chhattisgarh', img: 'map/6.jpg', about: 'Chhattisgarh features mesmerizing waterfalls like Chitrakote and the tribal heritage of Bastar.', link: '/chhattisgarh-tourism' },
    { state: 'Goa', img: 'map/7.jpg', about: 'Goa attracts tourists with its pristine beaches, Portuguese heritage, and vibrant nightlife in Baga and Calangute.', link: '/goa-tourism' },
    { state: 'Gujarat', img: 'map/8.jpg', about: 'Gujarat is home to the Gir National Park, the Statue of Unity, and the white desert of Rann of Kutch.', link: '/gujarat-tourism' },
    { state: 'Haryana', img: 'map/9.jpg', about: 'Haryana offers heritage sites like Kurukshetra, the Kingdom of Dreams in Gurugram, and the Surajkund Mela.', link: '/haryana-tourism' },
    { state: 'Himachal Pradesh', img: 'map/10.jpg', about: 'Himachal Pradesh is known for the hill stations of Shimla, Manali, and the breathtaking Spiti Valley.', link: '/himachal-tourism' },
    { state: 'Jharkhand', img: 'map/11.jpg', about: 'Jharkhand is home to the scenic Hundru Falls, Betla National Park, and the Parasnath Jain Temple.', link: '/jharkhand-tourism' },
    { state: 'Karnataka', img: 'map/12.jpg', about: 'Karnataka boasts the majestic Mysore Palace, Hampi ruins, and Coorg’s lush coffee plantations.', link: '/karnataka-tourism' },
    { state: 'Kerala', img: 'map/13.jpg', about: 'Kerala, God’s Own Country, is famous for the backwaters of Alleppey, Munnar’s tea gardens, and Kovalam Beach.', link: '/kerala-tourism' },
    { state: 'Madhya Pradesh', img: 'map/14.jpg', about: 'Madhya Pradesh features the UNESCO-listed Khajuraho Temples, Sanchi Stupa, and Kanha National Park.', link: '/madhya-pradesh-tourism' },
    { state: 'Maharashtra', img: 'map/15.jpg', about: 'Maharashtra is home to Mumbai’s Gateway of India, Ajanta-Ellora Caves, and the scenic hill stations of Lonavala and Mahabaleshwar.', link: '/maharashtra-tourism' },
    { state: 'Manipur', img: 'map/16.jpg', about: 'Manipur is known for the floating islands of Loktak Lake and the vibrant culture of Imphal.', link: '/manipur-tourism' },
    { state: 'Meghalaya', img: 'map/17.jpg', about: 'Meghalaya’s attractions include the living root bridges of Cherrapunji, the cleanest village Mawlynnong, and Umiam Lake.', link: '/meghalaya-tourism' },
    { state: 'Mizoram', img: 'map/18.jpg', about: 'Mizoram offers the picturesque Vantawng Falls, the lush Lushai Hills, and Reiek Tlang for adventure lovers.', link: '/mizoram-tourism' },
    { state: 'Nagaland', img: 'map/19.jpg', about: 'Nagaland is famous for the Hornbill Festival, Dzukou Valley, and tribal heritage villages like Khonoma.', link: '/nagaland-tourism' },
    { state: 'Odisha', img: 'map/20.jpg', about: 'Odisha is known for the Konark Sun Temple, Puri’s Jagannath Temple, and the serene Chilika Lake.', link: '/odisha-tourism' },
    { state: 'Punjab', img: 'map/21.jpg', about: 'Punjab offers the Golden Temple in Amritsar, the historic Wagah Border ceremony, and vibrant festivals like Baisakhi.', link: '/punjab-tourism' },
    { state: 'Rajasthan', img: 'map/22.jpg', about: 'Rajasthan is famous for the palaces of Jaipur, Jaisalmer’s sand dunes, and the majestic Udaipur Lake Palace.', link: '/rajasthan-tourism' },
    { state: 'Sikkim', img: 'map/23.jpg', about: 'Sikkim is home to the stunning Tsomgo Lake, the breathtaking Nathula Pass, and the vibrant MG Marg in Gangtok.', link: '/sikkim-tourism' },
    { state: 'Tamil Nadu', img: 'map/24.jpg', about: 'Tamil Nadu features the towering temples of Madurai, Marina Beach in Chennai, and the scenic Ooty hills.', link: '/tamil-nadu-tourism' },
    { state: 'Telangana', img: 'map/25.jpg', about: 'Telangana is home to the Charminar, the Golconda Fort, and the scenic Hussain Sagar Lake in Hyderabad.', link: '/telangana-tourism' },
    { state: 'Tripura', img: 'map/26.jpg', about: 'Tripura offers the stunning Ujjayanta Palace, Neermahal, and the ancient rock carvings of Unakoti.', link: '/tripura-tourism' },
    { state: 'Uttarakhand', img: 'map/27.jpg', about: 'Uttarakhand is known for the spiritual town of Rishikesh, the Valley of Flowers, and the pilgrimage sites of Kedarnath and Badrinath.', link: '/uttarakhand-tourism' },
    { state: 'Uttar Pradesh', img: 'map/28.jpg', about: 'Uttar Pradesh is home to the Taj Mahal, the sacred ghats of Varanasi, and the grand Kumbh Mela in Prayagraj.', link: '/uttar-pradesh-tourism' },
    { state: 'West Bengal', img: 'map/29.jpg', about: 'West Bengal boasts the colonial charm of Kolkata, the Sundarbans mangroves, and the scenic hill station of Darjeeling.', link: '/west-bengal-tourism' }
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
