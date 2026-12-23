import { useState } from "react";

import { close, logo, menu } from "../assets";
import { navLinks } from "../constants";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [toggle, setToggle] = useState(false);

  return (
    <nav
      aria-label="Main navigation"
      className="w-full flex py-6 justify-between items-center navbar relative"
    >
      <a href="#home" aria-label="HooBank — back to top">
        <img src={logo} alt="HooBank" className="w-[124px] h-[32px]" />
      </a>

      {/* Desktop navigation: hidden on mobile, visible from sm breakpoint (768px+) */}
      <ul className="list-none hidden sm:flex justify-end items-center flex-1">
        {navLinks.map((nav, index) => (
          <li key={nav.id} className={index === navLinks.length - 1 ? "mr-0" : "mr-4 md:mr-10"}>
            <a
              href={`#${nav.id}`}
              aria-current={active === nav.title ? "true" : undefined}
              onClick={() => setActive(nav.title)}
              className={`font-poppins block font-normal cursor-pointer text-[16px]
                hover:text-secondary transition-colors duration-300 rounded-full px-5 py-2
                ${active === nav.title ? "text-white" : "text-dimWhite"}`}
            >
              {nav.title}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger menu: visible below sm breakpoint */}
      <div className="sm:hidden flex flex-1 justify-end items-center">
        <button
          type="button"
          aria-label={toggle ? "Close menu" : "Open menu"}
          aria-expanded={toggle}
          onClick={() => setToggle(!toggle)}
          className="p-1 rounded-md"
        >
          <img
            src={toggle ? close : menu}
            alt=""
            aria-hidden="true"
            className="w-[28px] h-[28px] object-contain"
          />
        </button>
        {/* Dropdown sidebar with slide-in animation */}
        <div
          className={`${
            toggle ? "flex" : "hidden"
          } p-6 bg-black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[160px] rounded-xl sidebar z-[100]`}
        >
          <ul className="list-none flex flex-col justify-end items-start flex-1">
            {navLinks.map((nav, index) => (
              <li key={nav.id} className={index === navLinks.length - 1 ? "mb-0" : "mb-4"}>
                <a
                  href={`#${nav.id}`}
                  aria-current={active === nav.title ? "true" : undefined}
                  onClick={() => {
                    setActive(nav.title);
                    setToggle(false);
                  }}
                  className={`font-poppins font-normal cursor-pointer text-[16px]
                    hover:text-secondary transition-colors duration-300
                    ${active === nav.title ? "text-white" : "text-dimWhite"}`}
                >
                  {nav.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
