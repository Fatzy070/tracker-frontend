import Info from '../Data/Info';
import React, { useState } from 'react';
import { IoMdMenu } from "react-icons/io";
import { NavLink } from 'react-router-dom';
import { MdOutlineCancel } from "react-icons/md";

const Menu = () => {
  const [ open , setOpen ] = useState(false)
  const { dashboard } = Info
  const toggleOpen = () => {
    setOpen(!open)
  }

    return (
        <div>
            <div className='' onClick={toggleOpen}>
                <IoMdMenu size={22}/>
              </div> 

          {open && (
  <div className="absolute inset-0 bg-white/95 flex items-center justify-center z-50">
    <section className="relative w-full h-full flex items-center justify-center">
      {/* Cancel button */}
      <button
        onClick={() => setOpen(false)}
        className="absolute top-5 right-4 text-2xl text-green-700 hover:text-green-900"
      >
        <MdOutlineCancel />
      </button>

      {/* Nav links */}
      <nav className="flex flex-col space-y-2 text-[1.2rem] font-medium">
        {dashboard.map((item, index) => (
          <NavLink
            key={index}
            to={item.link}
            end={item.link === "/"}
            onClick={() => setOpen(false)}
            className="px-4 py-2 rounded-lg text-green-700 hover:bg-green-50"
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </section>
  </div>
)}

        </div>
    );
};

export default Menu;