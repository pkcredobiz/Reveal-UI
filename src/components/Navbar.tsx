import React from 'react'
import { NavLink } from 'react-router-dom'

export const Navbar: React.FC = () => (
  
    <nav  className="navbar navbar-dark bg-dark">
      <div className="container">
      <NavLink to="/" className="brand-logo">
        Application
      </NavLink>
      <ul className="right hide-on-med-and-down">
        <li cy-data="home-nav-link">
          <NavLink to="/">Home</NavLink>
        </li>
        
      </ul>
      </div>
    </nav >
    
  
)
