/* Navbar.js */
import React from 'react';
import './Navbar.css'; 

const Navbar = () => {
    
    return ( 
        
        <header className="main-navbar">
            <div className="nav-container">
                <div className="nav-brand">
                    <span className="nav-icon">📦</span>
                    <strong className="brand-name">My Inventory Hub</strong>
                </div>
                
                <ul className="nav-links">
                    <li>Dashboard</li>
                    <li>Analytics</li>
                    <li className="active">Stock Manager</li>
                </ul>

                <div className="user-profile">
                    <span>Admin Mode</span>
                </div>
            </div>
        </header>
    );
}

export default Navbar;