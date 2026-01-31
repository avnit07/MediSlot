import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const Navbar = () => {

    const navigate = useNavigate();

    const [showMenu,setShowMenu] = useState(false)
    const [token,setToken] = useState(true)

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
      <img className="w-44 cursor-pointer" src={assets.logo} alt="" />

      <ul className="hidden md:flex items-start gap-5 font-medium">

         <li className="py-1">
          <NavLink to="/">
            {({ isActive }) => (
              <>
                HOME
                {isActive && (
                  <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
                )}
              </>
            )}
          </NavLink>
        </li>

         <li className="py-1">
          <NavLink to="/doctors">
            {({ isActive }) => (
              <>
                ALL DOCTORS
                {isActive && (
                  <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
                )}
              </>
            )}
          </NavLink>
        </li>

         <li className="py-1">
          <NavLink to="/about">
            {({ isActive }) => (
              <>
                ABOUT
                {isActive && (
                  <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
                )}
              </>
            )}
          </NavLink>
        </li>

        <li className="py-1">
          <NavLink to="/contact">
            {({ isActive }) => (
              <>
                CONTACT
                {isActive && (
                  <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
                )}
              </>
            )}
          </NavLink>
        </li>
      </ul>

      <div className="flex items-center gap-4">
          <button onClick={()=>navigate('/login')} className="bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block">Create account</button>
      </div>     
    </div>
  );
};

export default Navbar;
