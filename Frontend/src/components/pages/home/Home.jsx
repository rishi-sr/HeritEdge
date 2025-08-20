import React from 'react';
import Thumbnail from './thumbnail/Thumbnail';
import Food from './food/Food';
import Foodinfo from './food-info/Foodinfo';
import Tourism from './tourism/Tourism';
import Tourisminfo from './tourism-info/Tourisminfo';
import Festival from './festivals/Festival';
import Festivalinfo from './festivals.info/Festivalinfo';
import Wrapper from './wrapper/Wrapper';
import Navbar from '../navbar/Navbar';
import BackToTop from '../backtotop/BackToTop';

const Home = () => {
  return (
    <>
      <BackToTop/>
      <section id="homepage">
        <Navbar/>
        <Thumbnail />
      </section>
      <section id="food">
        <Food />
      </section>
      <section id="food-info">
        <Foodinfo />
      </section>
      <section id="tourism">
        <Tourism />
      </section>
      <section id="tourism-info">
        <Tourisminfo />
      </section>
      <section id="festivals">
        <Festival />
      </section>
      <section id="festivals-info">
        <Festivalinfo />
      </section>
      <section id="wrapper">
        <Wrapper />
      </section>
    </>
  );
};

export default Home;
