import React, { useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import { FcLike } from "react-icons/fc";
import { IoBagRemoveOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { IoReorderThree } from "react-icons/io5";
import './NavBar.css';

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
    <div className='nav-top-section'>
    <ul className='nav-logo-icons-list'>
      <li className='nav-logo-icon'><IoSearchOutline /></li>
      <li className='nav-logo-icon'><FcLike /></li>
      <li className='nav-logo-icon'><IoBagRemoveOutline /></li>
      <li className='nav-logo-icon icon-profile'><CgProfile /></li>
    </ul>
    <select className='select-button'>
      <option>ENG</option>
    </select>
    </div>
    
      <button className="toggle-button" onClick={handleToggle}>
        <span className='bar'><IoReorderThree /></span>
      </button>
      <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
        <ul>
            <li>SHOP</li>
            <li>SKILLS</li>
            <li>STORIES</li>
            <li>ABOUT</li>
            <li>CONTACT</li>
        </ul>
      </div>
      <div className={`overlay ${isOpen ? 'active' : ''}`} onClick={closeMenu}></div>
    </nav>
  );
};

export default NavBar;