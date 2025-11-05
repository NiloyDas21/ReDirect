import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function Header(){
    return(
        <>
        <header className='shadow z-50 top-0 sticky'>

            <div className='bg-amber-50 flex px-6 py-4 m-auto '>

                <Link to="/" className='flex items-center'>
                    <div className="text-3xl font-semibold text-gray-700 p-5 px-8 ">Re<span className='text-amber-600'>Direct</span></div>
                </Link>


                <div className='lg:order-2 '>
                <Link 
                to="/login">
                    <div className="flex w-full justify-end px-5">
                        <button
                        
                        className="inline-block bg-blue-600 rounded-full my-3 text-amber-50 hover:bg-violet-600 active:ring-4 active:ring-violet-400 px-2 py-3">Login/SignUp</button>
                    </div>
                </Link>
                </div>


                <div className='lg:order-1 flex flex-wrap mt-4 px-4 mx-11 w-full gap-8'>
                    <NavLink
                    to="/"
                    className={ ({isActive}) => `${isActive?"text-orange-700":"text-gray-600"}`
                    }                    
                    >Home
                    </NavLink>
                    <NavLink
                    to="/about"
                    className={({isActive}) => `${isActive ?"text-orange-700" :"text-gray-600"}`}
                    >About Us</NavLink>

                </div>
            </div>

        </header>
        </>
    )
}

export default Header