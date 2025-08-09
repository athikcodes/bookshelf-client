import React, { use } from 'react';
import { NavLink } from 'react-router';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
const {user,signOutUser}= use(AuthContext);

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
    <li><NavLink to='/updateBook/:id'>UpdateBooks </NavLink></li>
    <li><NavLink to='/profile'>Profile </NavLink></li>
    </>

    return (
        <div className=' w-full'>
          <div className="navbar  shadow-sm">

    <div className="navbar-start dropdown">
    <div className="">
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
    <img src="https://i.ibb.co/h1BZby3B/pngtree-open-book-logo-png-image-15366757.png" alt="" className='w-21 '  />
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {
        share
      }
    </ul>
  </div>
  <div className="navbar-end ">
    {
      user ? <button className='cursor-pointer' onClick={handleSignOut}>signOut</button> : 
      <> 
      <NavLink to='/signIn' className="btn">SignIn</NavLink>
      <NavLink to='/signUp' className='btn ml-2'>SignUp</NavLink>
      </>
    }
  </div>
  
</div>
        </div>
    );
};

export default Navbar;