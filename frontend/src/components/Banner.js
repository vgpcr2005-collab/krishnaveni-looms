import React from 'react';
import '../styles/banner.css';

const Banner = () => {
  const logoUrl = process.env.PUBLIC_URL + '/publicimages/banner.png.jpeg';

  return (
    <div className="banner-container" aria-label="Krishnaveni Looms banner">
      <div className="banner-bg-text">
        <span className="bg-title">Krishnaveni Looms</span>
        <span className="bg-sub">Heritage in every drape</span>
      </div>
      <img
        src={logoUrl}
        alt="Krishnaveni Looms watermark"
        className="banner-watermark"
        onError={(e) => { e.target.style.display = 'none'; }}
      />
      <img
        src={logoUrl}
        alt="Krishnaveni Looms"
        className="banner-image"
        onError={(e) => { e.target.style.display = 'none'; }}
      />
    </div>
  );
};

export default Banner;
