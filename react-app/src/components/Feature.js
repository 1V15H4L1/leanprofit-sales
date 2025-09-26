import React from 'react';

const Feature = () => {
  return (
    <div className="home_feature-section section-padding">
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-xxl-6 col-lg-7 col-md-9" style={{ paddingBottom: '10px' }}>
            <div className="section-heading">
              <h2 className="section-heading__title heading-md text-black">
                 Transform the way you work  
              </h2>
              <p>
                Enable teams and departments to achieve their utmost potential by providing comprehensive visibility,
                fostering cross-functional collaboration. 
              </p>
            </div>
          </div>
        </div>

        <div className="row justify-content-center gutter-y-default">
          <div className="column card-style col-lg-3 col-md-6 col-sm-12 ">
            <figure>
              <img src="image/home-cleaned/real-time-insights.png" alt="stock image" />
            </figure>
            <div className="card-text">
              <h1>Real-Time Insights for Project Managers</h1>
              <p className="ellipsis">Optimize team compositions effortlessly with intelligent suggestions, leveraging advanced algorithms to analyze and understand diverse skill sets within your resource pool.
              </p>
            </div>
          </div>
          <div className="column card-style col-lg-3 col-md-6 col-sm-12">
            <figure>
              <img src="image/home-cleaned/streamlined-timesheets.png" alt="stock image" />
            </figure>
            <div className="card-text">
              <h1>Streamlined timesheets for Users</h1>
              <p className="ellipsis">Empower Project Managers with dynamic insights, transforming decision-making for
                consistently exceptional project outcomes.
              </p>
            </div>
          </div>
          <div className="column card-style col-lg-3 col-md-6 col-sm-12">
            <figure>
              <img src="image/home-cleaned/smart-resource-allocation.png" alt="stock image" />
            </figure>
            <div className="card-text">
              <h1> Smart Resource Allocation for Resource Managers</h1>
              <p className="ellipsis">Revolutionize team optimization with intelligent suggestions, seamlessly integrating
                with management workflows.</p>
            </div>
          </div>
          <div className="column card-style col-lg-3 col-md-6 col-sm-12">
            <figure>
              <img src="image/home-cleaned/profit-optimization.png" alt="stock image" />
            </figure>
            <div className="card-text">
              <h1>Profit Optimization for Management</h1>
              <p className="ellipsis">Revolutionize team optimization with intelligent suggestions, seamlessly integrating
                with management workflows.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feature;