import React from "react";
import BanImg from "../../assets/fi_16076057.png";
import BanImg2 from "../../assets/fi_5977575.png";
import BanImg3 from "../../assets/hero.png";

const Banners = () => {
  return (
    <div className="hero bg-base-200 min-h-screen flex flex-col  items-center justify-between">
      <div className="hero-content text-center ">
        <div className="max-w-md">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            We Build <span className="text-purple-600">Productive</span> Apps
          </h1>
          <p className="py-6  md:text-base text-gray-700">
            At HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting.Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>
          <div className="flex justify-center gap-4">
            <button className="btn btn-primary flex items-center gap-2">
              {" "}
              <img src={BanImg} alt="" className="w-5 h-5" /> Google Play
            </button>
            <button className="btn btn-primary">
              {" "}
              <img src={BanImg2} alt="app store" className="w-5 h-5" /> App
              Store
            </button>
          </div>
        </div>
      </div>
      <div>
        <img
          src={BanImg3}
          alt="Hero-Banner"
          className="w-full max-w-3xl rounded-lg shadow-lg "
        />
      </div>
      <div className="w-full bg-gradient-to-tr from-[#632EE3] to-[#9F62F2] ">
        <div className="text-center mb-8 ">
          <div>
            <h1 className="text-white font-bold text-2xl md:text-3xl mb-6">
              Trusted by Millions, Built for You
            </h1>
          </div>
          <div className="stats shadow flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="stat place-items-center">
              <div className="stat-title text-white">Downloads</div>
              <div className="stat-value text-white">29.6M</div>
              <div className="stat-desc text-white">
                21% more than last month
              </div>
            </div>

            <div className="stat place-items-center">
              <div className="stat-title text-white">Users</div>
              <div className="stat-value text-white">906K</div>
              <div className="stat-desc text-white">
                46% more than last month
              </div>
            </div>

            <div className="stat place-items-center">
              <div className="stat-title text-white">New Registers</div>
              <div className="stat-value text-white">132+</div>
              <div className="stat-desc text-white">31 more will Launch</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banners;
