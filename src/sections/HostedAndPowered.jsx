import React from "react";
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import img8 from "@/images/Hosted 8.png";
import img5 from "@/images/Hosted 5.jpg";
import img7 from "@/images/Hosted 7.jpg";
import img9 from "@/images/Hosted 9.png";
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
            breakpoint: { max: 1279, min: 640 },
            items: 3
        },
        // tablet: {
        //     breakpoint: { max: 1024, min: 768 },
        //     items: 2
        // },
        mobile: {
            breakpoint: { max: 640, min: 375 },
            items: 1
        }
    };
  return (
    <div className="bg-gray-200">
      <div
        className="xl:mt-0 sm:mt-[12] px-20 w-full 2xl:h-[350px] xl:h-[280px] flex justify-center align-center 
      bg-gradient-to-r from-[#4152A0] via-[#ED276D] to-[#FCB148] text-white text-center  2xl:text-[25px] xl:text-[20px] sm:text-[14px] leading-[34.86px] xl:py-0 min-[320px]:py-6 max-[600px]:py-6 sm:flex-row min-[320px]:text-center max-[600px]:text-center 
      min-[1024px]:text-center max-[1526px]:text-center 2xl:text-center
       max-[600px]:h-[210px]"
      >
        <div className="lg:max-w-[1241px] lg:mb-0 min-[320px]:mb-2 max-[600px]:mb-2 2xl:mt-0 2xl:mb-8 sm:mt-0 font-semibold flex justify-center align-center flex-col">
          <span className="sm:mb-8">Hosted and Powered By</span>
          <span className=" 2xl:text-[40px] xl:text-[40px] md:text-[25px] sm:text-[20px] font-bold leading-normal">Philippine Chamber of Commerce & Industry - Iloilo Chapter, Inc. (PCCI-Iloilo)</span>

        </div>
      </div>
      <div
        className="w-full h-full md:h-[250px] lg:h-[300px] xl:h-[350px] 2xl:mt-[-60px] xl:mt-[-40px] md:mt-[-40px] 
      text-white text-center  2xl:text-[25px] xl:text-[20px] sm:text-[14px] leading-[34.86px] xl:py-0 min-[320px]:py-6 max-[600px]:py-6 sm:flex-row min-[320px]:text-center max-[600px]:text-center 
      min-[1024px]:text-center max-[1526px]:text-center 2xl:text-center
      min-[320px]:mt-[-50px] max-[600px]:mt-[-50px] max-[375px]:h-[200px] max-[400px]:h-[250px] max-[500px]:h-[290px] max-[550px]:h-[320px] max-[639px]:h-[400px] " 
      >
        <div className="mb-[60px] sm:mx-4 lg:mx-8 xl:mx-16 ">
            <Carousel
                responsive={responsive}
                swipeable={true}
                draggable={false}
                infinite={true}
                autoPlay={true}
                removeArrowOnDeviceType={["mobile"]}
                itemClass="carousel-item-padding-40-px"
            >
                <img src={img8} alt="image8" className="object-cover rounded-lg"/>
                <img src={img5} alt="image5" className="object-cover rounded-lg"/>
                <img src={img7} alt="image7" className="object-cover rounded-lg"/>
                <img src={img9} alt="image9" className="object-cover rounded-lg"/>
            </Carousel>;
        </div>
      </div>
    </div>
  );
};

export default HostedAndPowered;
