import { useState } from "react";
import logo from "../assets/logo.webp";
import { RiCloseLine, RiMenu3Line } from "@remixicon/react";
import { LINKS } from "../constants";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="border-b-3 border-slate-200">    
      <div className="max-w-7xl mx-auto flex justify-between items-center py-8">
        <div className="pl-2">
          <a href="#">
            <img src={logo} alt="VastuSpaze" width={150} height={15} />
          </a>
        </div>
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-2xl pr-2 focus:outline-none"
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
          >
            {isOpen ? <RiCloseLine /> : <RiMenu3Line />}
          </button>
        </div>
        <div className="hidden md:flex space-x-8 md:space-x-4 pr-2">
          {LINKS.map((link, index) => (
            <a
              key={index}
              href={link.link}
              className="uppercase text-sm font-medium"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>

      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden absolute bg-neutral-100 w-full py-5 px-4 mt-2 border-b-4 border-slate-200`}>
          {LINKS.map((links,index)=>(
            <a key={index} href={links.link} className='uppercase text-lg font-medium block py-2 cursor-pointer tracking-wide'>
               {links.name} 
            </a>
          ))}
      </div>
    </nav>
  );
};

export default Navbar;
