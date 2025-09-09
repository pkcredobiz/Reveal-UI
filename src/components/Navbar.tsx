import React from 'react'
import { NavLink } from 'react-router-dom'

export const Navbar: React.FC = () => (
  
    <nav  className="navbar">
      <div className="container">
      <NavLink to="/" className="brand-logo logoText">
        Reveal
      </NavLink>
      {/* <ul className="right hide-on-med-and-down">
        <li cy-data="home-nav-link">
          <NavLink to="/">Home</NavLink>
        </li>
        
      </ul> */}
      </div>
    </nav >
    
  
)
