import React from 'react';

const Footer = () => {
  return (
    <div className="footer-v2 footer-padding-default footer-l02">
      <div className="container">
        <div className="row row--footer-main">
          <div className="col-sm-6 col-md-6 col-lg-8 col-xl-8 col-xxl-6">
            <div className="footer__content-block" style={{ paddingBottom: '50px' }}>
              <div className="footer__content-text">
                <div className="footer-brand">
                  <img src="image/lp.png" alt="image alt" style={{ width: '50px', height: '50px' }} />
                </div>
              </div>
              <br />
              <ul className="list-social">
                <li>
                  <a href="https://www.linkedin.com/company/leanprofit/">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                </li>
                <li>
                  <a href="https://x.com/leanprofit_ai?t=OoIgLm8D-r-v0n5YEvjeVg&amp;s=09">
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                </li>
                <li>
                  <a href="https://instagram.com/leanprofit.ai?igshid=YTQwZjQ0NmI0OA==">
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-sm-3 col-md-3 col-lg-2 col-xl-2 col-xxl-3">
            <div className="row row--list-block" style={{ paddingBottom: '50px' }}>
              <div
                className="col-auto col-md-12 col-lg-auto col-xl-auto col-xxl-auto"
              >
                <div className="footer-content-block">
                  <ul className="footer-list">
                    <li>
                      <a href="features.html">Features</a>
                    </li>
                    <li>
                      <a href="blog.html">Blogs</a>
                    </li>
                    <li>
                      <a href="contact.html">Contact Us</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;