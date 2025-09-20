import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import HappyBurger1 from './Imagenes/HappyBurguer1.jpg';
import HappyBurger2 from './Imagenes/HappyBurguer2.jpg';
import HappyBurger3 from './Imagenes/HappyBurguer3.jpg';
import Salad from './Imagenes/HappySalad.png';
import Nuggets from './Imagenes/HappyNuggets.png';

const Carousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };

  return (
    <Slider {...settings} className="carousel">
      <div>
        <img src={HappyBurger1} alt="Happy Burger 1" className="carousel-image" />
      </div>
      <div>
        <img src={HappyBurger2} alt="Happy Burger 2" className="carousel-image" />
      </div>
      <div>
        <img src={HappyBurger3} alt="Happy Burger 3" className="carousel-image" />
      </div>
      <div>
        <img src={Salad} alt="Salad" className="carousel-image" />
      </div>
      <div>
        <img src={Nuggets} alt="Nuggets" className="carousel-image" />
      </div>
    </Slider>
  );
}

const SampleNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} custom-arrow`}
      style={{
        ...style,
        right: '10px', // Ajuste de la posición
      }}
      onClick={onClick}
    >
      &#9654;
    </div>
  );
}

const SamplePrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} custom-arrow`}
      style={{
        ...style,
        left: '10px', // Ajuste de la posición
      }}
      onClick={onClick}
    >
      &#9664;
    </div>
  );
}

export default Carousel;
