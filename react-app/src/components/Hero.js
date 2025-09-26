import React from 'react';

const Hero = () => {
  return (
    <div className="home_hero-section section-padding-120" id="hero">
      <div className="container">
        <div className="row row--custom">
          <div className="col-lg-5 col-md-7 col-xs-8 col-10" data-aos-duration="1000" data-aos="fade-left" data-aos-delay="300">
            <div className="home_hero-image-block">
              <div className="home_hero-image">
                <img src="image/home/header%202.svg" alt="hero image" className="main-img" />
                <div className="home_hero-image-shape">
                  <img src="image/home/hero-image-shape.svg" alt="hero shape" style={{ marginTop: '60px' }} className="main-img-2" />
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-auto col-lg-7 col-md-10" data-aos-duration="1000" data-aos="fade-right" data-aos-delay="300">
            <div className="home_hero-content">
              <div className="home_hero-content-text">
                <h1 className="hero-content__title heading-xl text-black">
                  Increase Productivity, Maximize Profits.
                </h1>
                <p>
                  Streamlining project profitability through AI-driven resource optimization and real-time insights.
                </p>
              </div>
              <div className="home_hero-button-group">
                <a className="btn-masco btn-primary-l02 btn-fill--up" href="contact.html">
                  <span>Try Out Beta</span>
                </a>
                <a href="contact.html" className="btn-masco btn-outline-l02 btn-fill--up">
                  <span>Talk to Sales</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;