import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate, useLocation } from 'react-router';


const PrivateRoutes = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();
    
        if(loading) return (
      <div className="flex justify-center items-center h-screen bg-white">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-500"></div>
    </div>
    );
            
        if (!user) {
        return <Navigate to="/signin" state={{ from: location.pathname}} replace  />;
        }

        return children;


       
};

export default PrivateRoutes;
