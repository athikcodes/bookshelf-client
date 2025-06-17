import React from 'react';
import HomeSlider from '../../HomeDeatils/HomeSlider';
import PopularsBooks from '../../HomeDeatils/PopularsBooks';
import FeaturedCategories from '../../HomeDeatils/FeaturedCategories';
import FeaturedBooks from '../../HomeDeatils/FeaturedBooks ';
import Testimonials from '../../HomeDeatils/Testimonials ';

const Home = () => {
    return (
        <div>
            
            <HomeSlider></HomeSlider>
            <PopularsBooks></PopularsBooks>
            <FeaturedCategories></FeaturedCategories>
            <FeaturedBooks></FeaturedBooks>
            <Testimonials></Testimonials>
        </div>
    );
};

export default Home;