import React from 'react';
import "./sliderhistory.scss";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from 'react-router-dom';

const data = [
    { state: 'Delhi', img: 'map/1.jpg', about: 'Delhi is famous for Chole Bhature, a delicious combination of spicy chickpeas and deep-fried bread.', link: 'delhi-food' },
    { state: 'Bihar', img: 'map/2.jpg', about: 'Bihar is famous for Litti Chokha, a traditional dish made of wheat and gram flour balls served with mashed potatoes and brinjal.' },
    { state: 'Andhra Pradesh', img: 'map/3.jpg', about: 'Andhra Pradesh is famous for Andhra Chicken Biryani, a spicy and flavorful rice dish cooked with aromatic spices and chicken.' },
    { state: 'Arunachal Pradesh', img: 'map/4.jpg', about: 'Arunachal Pradesh is famous for Thukpa, a delicious noodle soup with vegetables and meat, influenced by Tibetan cuisine.' },
    { state: 'Assam', img: 'map/5.jpg', about: 'Assam is famous for Assam Tea and Assamese Fish Curry, made with mustard seeds and tangy flavors.' },
    { state: 'Chhattisgarh', img: 'map/6.jpg', about: 'Chhattisgarh is famous for Chana Samosa and Faraa, traditional snacks enjoyed with chutneys.' },
    { state: 'Goa', img: 'map/7.jpg', about: 'Goa is famous for Goan Fish Curry, a coconut-based spicy curry made with fresh seafood.' },
    { state: 'Gujarat', img: 'map/8.jpg', about: 'Gujarat is famous for Dhokla, a soft, steamed savory cake made from fermented rice and lentils.' },
    { state: 'Haryana', img: 'map/9.jpg', about: 'Haryana is famous for Bajre ki Khichdi, a wholesome dish made with pearl millet, eaten with ghee and curd.' },
    { state: 'Himachal Pradesh', img: 'map/10.jpg', about: 'Himachal Pradesh is famous for Siddu, a steamed wheat bun stuffed with nuts and served with ghee.' },
    { state: 'Jharkhand', img: 'map/11.jpg', about: 'Jharkhand is famous for Thekua, a crispy, deep-fried snack made from wheat flour and jaggery.' },
    { state: 'Karnataka', img: 'map/12.jpg', about: 'Karnataka is famous for Bisi Bele Bath, a spicy and tangy rice dish cooked with lentils and vegetables.' },
    { state: 'Kerala', img: 'map/13.jpg', about: 'Kerala is famous for Puttu and Kadala Curry, a delicious steamed rice cake served with black chickpea curry.' },
    { state: 'Madhya Pradesh', img: 'map/14.jpg', about: 'Madhya Pradesh is famous for Poha, a light and tasty breakfast dish made with flattened rice and spices.' },
    { state: 'Maharashtra', img: 'map/15.jpg', about: 'Maharashtra is famous for Vada Pav, a spicy potato fritter sandwich served with chutneys.' },
    { state: 'Manipur', img: 'map/16.jpg', about: 'Manipur is famous for Eromba, a fermented fish and mashed potato dish flavored with chili and herbs.' },
    { state: 'Meghalaya', img: 'map/17.jpg', about: 'Meghalaya is famous for Jadoh, a flavorful rice dish cooked with pork and traditional spices.' },
    { state: 'Mizoram', img: 'map/18.jpg', about: 'Mizoram is famous for Bai, a light soup made with vegetables, bamboo shoots, and meat.' },
    { state: 'Nagaland', img: 'map/19.jpg', about: 'Nagaland is famous for Smoked Pork, slow-cooked pork with bamboo shoots and Naga spices.' },
    { state: 'Odisha', img: 'map/20.jpg', about: 'Odisha is famous for Dalma, a nutritious dish made with lentils and vegetables, cooked with mustard seeds and spices.' },
    { state: 'Punjab', img: 'map/21.jpg', about: 'Punjab is famous for Makki di Roti & Sarson da Saag, a winter delicacy made with maize flour bread and mustard greens.' },
    { state: 'Rajasthan', img: 'map/22.jpg', about: 'Rajasthan is famous for Dal Baati Churma, a royal dish consisting of baked wheat dumplings, lentil curry, and sweetened wheat crumble.' },
    { state: 'Sikkim', img: 'map/23.jpg', about: 'Sikkim is famous for Momos, steamed dumplings filled with vegetables or meat, served with spicy chutney.' },
    { state: 'Tamil Nadu', img: 'map/24.jpg', about: 'Tamil Nadu is famous for Chettinad Chicken, a fiery and flavorful dish made with aromatic spices and coconut.' },
    { state: 'Telangana', img: 'map/25.jpg', about: 'Telangana is famous for Hyderabadi Biryani, a world-famous dish made with fragrant basmati rice, marinated meat, and saffron.' },
    { state: 'Tripura', img: 'map/26.jpg', about: 'Tripura is famous for Mui Borok, a traditional tribal dish made with fermented fish and vegetables.' },
    { state: 'Uttarakhand', img: 'map/27.jpg', about: 'Uttarakhand is famous for Kafuli, a nutritious green curry made with spinach, fenugreek, and buttermilk.' },
    { state: 'Uttar Pradesh', img: 'map/28.jpg', about: 'Uttar Pradesh is famous for Tunday Kababi, melt-in-the-mouth kebabs made with minced meat and special spices.' },
    { state: 'West Bengal', img: 'map/29.jpg', about: 'West Bengal is famous for Rosogolla, a soft, spongy sweet made from chhena (cottage cheese) and sugar syrup.' }
];


const SliderHistory = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1366,
                settings: {
                    slidesToShow: 4,
                },
            },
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

export default SliderHistory;
