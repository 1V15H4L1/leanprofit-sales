import React from 'react';

const Header = () => {
  return (
    <header className="site-header site-header--transparent site-header--sticky">
      <div className="container">
        <nav className="navbar site-navbar">
          <div className="brand-logo">
            <a href="#">
              <img className="logo-light" src="image/leanprofit.png" alt="brand logo" />
              <img className="logo-dark" src="image/leanprofit.png" alt="brand logo" />
            </a>
          </div>
          <div className="menu-block-wrapper">
            <div className="menu-overlay"></div>
            <nav className="menu-block" id="append-menu-header">
              <div className="mobile-menu-head">
                <a href="home.html">
                  <img style={{width:'200px', marginLeft: '10px'}} src="image/theme-white.png" alt="brand logo" />
                </a>
                <div className="current-menu-title"></div>
                <div className="mobile-menu-close">&times;</div>
              </div>
              <ul className="site-menu-main">
                <li className="nav-item nav-item-has-children">
                  <a href="features.html" className="nav-link-item drop-trigger">Features</a>
                </li>
                <li className="nav-item nav-item-has-children">
                  <a href="blog.html" className="nav-link-item drop-trigger">Blogs</a>
                </li>
                <li className="nav-item nav-item-has-children">
                  <a href="contact.html" className="nav-link-item drop-trigger">Contact Us</a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="mobile-menu-trigger">
            <span></span>
          </div>
          <div className="header-cta-btn-wrapper">
            <a href="contact.html" className="btn-masco btn-masco--header btn-secondary-l02 btn-fill--up">
              <span>Sign Up for Beta</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;