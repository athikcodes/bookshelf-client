  import React from 'react';

  import { Autoplay, Navigation, Pagination } from 'swiper/modules';
  import { Swiper, SwiperSlide } from 'swiper/react'; 


  import 'swiper/css';
  import 'swiper/css/navigation';
  import 'swiper/css/pagination';
  import './HomeCss.css' ;
    const HomeSlider = () => {
      const slides = [
  {
    id: 1,
    title: 'Sapiens: A Brief History of Humankind',
    description: 'Sapiens is a thought-provoking exploration of human history, tracing our evolution from primitive beings to modern civilizations.',
    imageUrl: 'https://i.ibb.co.com/7ds79X7v/jaredd-craig-HH4-WBGNyltc-unsplash.jpg',
  },
  {
    id: 2,
    title: 'The Alchemist',
    description: ' A philosophical novel about a shepherds journey to fulfill his personal legend and discover life s true treasures',
    
    imageUrl: 'https://i.ibb.co.com/tpsPZNbZ/carmen-penaranda-2vdk-Nvgbgno-unsplash.jpg',
  },
  {
    id: 3,
    title: 'To Kill a Mockingbird',
    description: 'A powerful novel exploring racial injustice and moral growth through the eyes of a young girl in the American South',
    button: 'Learn More',
    imageUrl: 'https://i.ibb.co.com/gbvWD1zk/lilly-rum-iy-KVGRu79-G4-unsplash.jpg',
  },
];
    return (
        <div className='max-w-11/12 m-auto mt-8'>
            
             <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000 }}
                loop={true}
                className="mySwiper">

      { 
      
          slides.map((slide) => (
          <SwiperSlide key={slide.id}>
          <div
            className="slide text-center"
            style={{
              backgroundImage: `url(${slide.imageUrl})`,
            }}>

              <div className="slide-content">
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
              
            </div>
          </div>
        </SwiperSlide>
        
      )) }
    </Swiper>
        </div>
    );
};

export default HomeSlider;