import React, { useState } from 'react';
import Links from '../links/Links';
import { Menu } from 'lucide-react';
import { X } from 'lucide-react';

const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];

const Navbar = () => {
    const [open,setopen]=useState(false)

    const menuButton=(open)=>{
      setopen(!open)
    }
    const links=navLinks.map(menuLink=><Links
                    key={menuLink.id}
                    menuLink={menuLink}
                    ></Links>)
    return (
        <nav className='flex justify-between mx-3'>
            <span onClick={()=>menuButton(open)} className='flex'>
              {
                open?
                <X className='md:hidden'></X>
                :
                <Menu className='md:hidden'></Menu>
              }
              <ul className={`md:hidden absolute
                ${open?'top-10':'-top-64'} 
                p-4 bg-slate-200 text-center duration-1000`}>
                {links}
              </ul>
              <h3 className="ml-4">My Menubar</h3>
            </span>
            
            <ul className='hidden md:flex gap-10'>
                {
                  links
                }
            </ul>
            <button>Sign in</button>
        </nav>
    );
};

export default Navbar;