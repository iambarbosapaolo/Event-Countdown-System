import React from "react";
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import img2 from "@/images/Hosted 2.png";
import img3 from "@/images/Hosted 3.png";
import img4 from "@/images/Hosted 4.png";

const HostedAndPowered = () => {
    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 1280 },
            items: 3
        },
        desktop: {
            breakpoint: { max: 1279, min: 1024 },
            items: 3
        },
        tablet: {
            breakpoint: { max: 1024, min: 450 },
            items: 3
        },
        mobile: {
            breakpoint: { max: 449, min: 640 },
            items: 1
        }
    };
  return (
    <div className="bg-gray-200">
      <div
        className="2xl:mt-0 xl:mt-24 sm:mt-[12] px-20 w-full 2xl:h-[350px] xl:h-[280px] flex justify-center align-center 
      bg-gradient-to-r from-[#4152A0] via-[#ED276D] to-[#FCB148] text-white text-center  2xl:text-[25px] xl:text-[20px] sm:text-[14px] leading-[34.86px] xl:py-0 min-[320px]:py-6 max-[600px]:py-6 sm:flex-row min-[320px]:text-center max-[600px]:text-center 
      min-[1024px]:text-center max-[1526px]:text-center 2xl:text-center
      min-[320px]:h-[210px] max-[600px]:h-[210px]"
      >
        <div className="lg:max-w-[1241px] lg:mb-0 min-[320px]:mb-2 max-[600px]:mb-2 2xl:mt-0 2xl:mb-8 sm:mt-0 font-semibold flex justify-center align-center flex-col">
          <span className="mb-8">Hosted and Powered By</span>
          <span className=" 2xl:text-[40px] xl:text-[40px] md:text-[25px] sm:text-[20px] font-bold leading-normal">Philippine Chamber of Commerce & Industry - Iloilo Chapter, Inc. (PCCI-Iloilo)</span>

        </div>
      </div>
      <div
        className="w-full xl:h-[250px] 2xl:mt-[-60px] xl:mt-[-40px] md:mt-[-40px] 2xl:mb-[60px] 
      text-white text-center  2xl:text-[25px] xl:text-[20px] sm:text-[14px] leading-[34.86px] xl:py-0 min-[320px]:py-6 max-[600px]:py-6 sm:flex-row min-[320px]:text-center max-[600px]:text-center 
      min-[1024px]:text-center max-[1526px]:text-center 2xl:text-center
      min-[320px]:mt-[-50px] max-[600px]:mt-[-50px] min-[320px]:h-[210px] max-[600px]:h-[210px]" 
      >
        <div className="mb-[60px] mx-16 ">
            <Carousel
                responsive={responsive}
                swipeable={true}
                draggable={false}
                infinite={true}
                autoPlay={true}
            >
                <img src={img2} alt="image2" className="2xl:w-[550px] 2xl:h-[320px] xl:w-[450px] xl:h-[270px]  md:w-[300px] md:h-[220px] min-[320px]:h-[200px] max-[600px]:h-[200px] px-2"/>
                <img src={img3} alt="image3" className="2xl:w-[550px] 2xl:h-[320px] xl:w-[450px] xl:h-[270px] md:w-[300px] md:h-[220px] min-[320px]:h-[200px] max-[600px]:h-[200px] px-2" />
                <img src={img4} alt="image3" className="2xl:w-[550px] 2xl:h-[320px] xl:w-[450px] xl:h-[270px] md:w-[300px] md:h-[220px] min-[320px]:h-[200px] max-[600px]:h-[200px] px-2"/>
            </Carousel>;
        </div>
      </div>
    </div>
  );
};

export default HostedAndPowered;
