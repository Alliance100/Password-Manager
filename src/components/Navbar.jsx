import React from 'react';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="logo">
                    <span>Pass</span><span className="text-green">Manager</span>
                </div>
                <a href="https://github.com/Alliance100/" target="_blank" rel="noopener noreferrer" className="github-btn" style={{ textDecoration: 'none' }}>
                    <img className="github-icon" src="/icons/github.svg" alt="github logo" />
                    <span className="github-text">GitHub</span>
                </a>
            </div>
        </nav>
    )
}

export default Navbar;