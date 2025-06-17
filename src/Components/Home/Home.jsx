import React from 'react';
import HomeSlider from '../../HomeDeatils/HomeSlider';
import PopularsBooks from '../../HomeDeatils/PopularsBooks';
import FeaturedCategories from '../../HomeDeatils/FeaturedCategories';

const Home = () => {
    return (
        <div>
            
            <HomeSlider></HomeSlider>
            <PopularsBooks></PopularsBooks>
            <FeaturedCategories></FeaturedCategories>
            
        </div>
    );
};

export default Home;