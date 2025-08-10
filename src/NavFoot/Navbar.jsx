import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
const {user, signOutUser}= use(AuthContext);

  const handleSignOut = () => {
  signOutUser()
    .then(() => {
      console.log("User signed out successfully");
    })
    .catch((error) => {
      console.log("Sign out error:", error);
    });
};

    const share = <>
    <li><NavLink to='/'>Home</NavLink></li>
    <li><NavLink to='/bookShelf'>Bookshelf </NavLink></li>
    {/* <li><NavLink to='/bookDetails/:id'>BookDetails </NavLink></li> */}
    <li><NavLink to='/addBook'>AddBooks </NavLink></li>
    <li><NavLink to='/myBook'>MyBooks </NavLink></li>
    {/* <li><NavLink to='/updateBook/:id'>UpdateBooks </NavLink></li> */}
    <li><NavLink to='/profile'>Profile </NavLink></li>
    </>

    return (
        <div className=' w-full h-22 shadow-sm bg-base-100'>
          <div className="navbar max-w-11/12 m-auto">

    <div className="navbar-start dropdown">
    <div>
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {
            share
        }

      </ul>
    </div>
    <img src="https://i.ibb.co/h1BZby3B/pngtree-open-book-logo-png-image-15366757.png" alt="" className='w-20 '  />
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {
        share
      }
    </ul>
  </div>
  <div className="navbar-end ">
    {user ? (
          <>
            {/* Profile pic with tooltip */}
            <div className="tooltip tooltip-bottom mr-2" data-tip={  user.email || user.displayName}>
              <img
                src={user.photoURL || "https://i.ibb.co.com/gbvWD1zk/lilly-rum-iy-KVGRu79-G4-unsplash.jpg"}
                alt="User Avatar"
                className="w-11 h-11 rounded-full border-1 border-green-200 cursor-pointer"
              />
            </div>
            <button onClick={handleSignOut} className="btn bg-blue-500 btn-sm text-sm py-4 text-white">LogOut</button>
          </>
        ) : (
          <Link to="/signIn" className="btn bg-blue-500 btn-sm text-sm py-4 text-white">Login</Link>
        )}
    </div>
  
</div>
</div>
    );
};

export default Navbar;