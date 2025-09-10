import React from "react";
import banner from "../assets/banner.png";
import { LuCalendarPlus2 } from "react-icons/lu";
import { FiCalendar } from "react-icons/fi";
import { FaRegFile } from "react-icons/fa";
import { PiUsersThreeBold } from "react-icons/pi";
const Hero = () => {
  return (
    <>
      <section className="">
        <div className="">
          <div className="row">
            <div className="">
              <div className="banner w-100 h-100">
                <img src={banner} className="img-fluid" alt="banner" />
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
