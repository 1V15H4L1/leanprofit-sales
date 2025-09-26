import React from 'react';

const Integration = () => {
  return (
    <div className="home_feature-section section-padding">
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-xxl-6 col-lg-7 col-md-9">
            <div className="section-heading">
              <h2 className="section-heading__title heading-md text-black">
                 Robust Solutions for Seamless Growth
              </h2>
              <p>
                leanprofit.ai is a single platform that allows teams to scale smoothly with dedicated support,
                industry-leading security, and a wealth of resources to help teams tackle complex work.  
              </p>
            </div>
          </div>
        </div>
        <div className="row justify-content-center gutter-y-default">
          <div className="col-lg-3 col-md-5" data-aos-duration="1000" data-aos="fade-left" data-aos-delay="700">
            <div className="feature-card h-100">
              <div className="feature-card__icon">
                <img src="image/icons/security.png" alt="image alt" style={{ width: '70px', height: '70px' }} />
              </div>
              <div className="feature-card__body">
                <h3 className="feature-card__title">Security</h3>
                <p>
                  We prioritize your peace of mind with dedicated Azure SQL Databases, encrypted data in transit and at
                  rest, and industry-standard security to safeguard sensitive information.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-5" data-aos-duration="1000" data-aos="fade-left" data-aos-delay="600">
            <div className="feature-card h-100">
              <div className="feature-card__icon">
                <img src="image/icons/reliable.png" alt="image alt" style={{ width: '70px', height: '70px' }} />
              </div>
              <div className="feature-card__body">
                <h3 className="feature-card__title">
                  Availability
                </h3>
                <p>
                  leanprofit.ai guarantees robust infrastructure, ensuring optimal availability, reliability, and
                  performance, with a rock-solid uptime commitment for near-zero downtime.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-5" data-aos-duration="1000" data-aos="fade-left" data-aos-delay="500">
            <div className="feature-card h-100">
              <div className="feature-card__icon">
                <img src="image/icons/info.png" alt="image alt" style={{ width: '70px', height: '70px' }} />
              </div>
              <div className="feature-card__body">
                <h3 className="feature-card__title">Support</h3>
                <p>
                  Count on our dedicated support team for exceptional assistance, providing timely and effective
                  solutions to ensure a seamless and productive experience.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-5" data-aos-duration="1000" data-aos="fade-left" data-aos-delay="400">
            <div className="feature-card h-100">
              <div className="feature-card__icon">
                <img src="image/icons/onboarding.png" alt="image alt" style={{ width: '70px', height: '70px' }} />
              </div>
              <div className="feature-card__body">
                <h3 className="feature-card__title">Onboarding</h3>
                <p>
                  Dive into leanprofit.ai within minutes with an intuitive interface and dedicated professional services
                  team for a smooth onboarding experience, from seamless migration to tailored support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Integration;