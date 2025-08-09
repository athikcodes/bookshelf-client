import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate, useLocation } from 'react-router';


const PrivateRoutes = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();
    
        if(loading) return(
            <div className="flex justify-center items-center h-screen">
            <div className="w-13 h-13 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
            
        if (!user) {
        return <Navigate to="/signin" state={{ from: location.pathname}} replace  />;
        }

        return children;


       
};

export default PrivateRoutes;
