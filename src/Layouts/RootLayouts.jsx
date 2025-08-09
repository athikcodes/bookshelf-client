import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../NavFoot/Navbar';
import Footer from '../NavFoot/Footer';

const RootLayouts = () => {
    return (
        <div>
            <Navbar></Navbar>
            <div className='min-h-[calc(100vh-470px)]'>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default RootLayouts;