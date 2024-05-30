import { Button } from "@/components/ui/button";
import TripleE from "@/images/Brough you by 1.png";
import img1 from "@/images/TourPackages/Tour Packages - EON TRAVEL AND TOURS-2.png";
import img2 from "@/images/TourPackages/Tour Packages - EON TRAVEL AND TOURS-3.png";
import img3 from "@/images/TourPackages/Tour Packages - EON TRAVEL AND TOURS-4.png";
import img4 from "@/images/TourPackages/Tour Packages - EON TRAVEL AND TOURS-5.png";
import { BsSearch } from "react-icons/bs";

const TourPackages = () => {
  return (
    <div className=" ">
      {/* lg:gap-8  */}
      <div className="flex flex-col items-center gap-8 mx-5 my-10 ">
        <div className="text-center">
          <h3 className="font-bold text-[28px] leading-[70px] md:text-[30px] md:leading-[48.76px] lg:text-left lg:text-[40px] lg:leading-[70px] bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text">
            Tour Packages
          </h3>
          <p className=" text-[16px] mx-20">
            For bookings of tour packages, please contact Eon Travel and Tours
            through their mobile number 0917 624 4023 or email address,
            sales.travel@eongroup.com.ph.
          </p>
        </div>
        {/* pb-2 md:pt-4 md:h-[278px]  lg:w-[480px] lg:h-[540px] */}
        <div className="w-full md:flex md:gap-3 md:justify-between lg:justify-center lg:flex lg:flex-row  md:mx-auto  ">
          <div className="lg:flex md:gap-3">
            {/* from-[#ED276D] via-[#A63883] to-[#4152A0] */}
            <div className="lg:h-[230px] pb-[20px] hover:transition relative group">
              <img
                alt="gallery"
                className="block h-full w-full rounded-lg object-cover object-center"
                src={img1}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#4152A0] via-[#A63883] to-[#ED276D] rounded-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <BsSearch className="text-white text-[40px] " />
              </div>
            </div>
            <div className="lg:h-[230px] pb-[20px] hover:transition relative group">
              <img
                alt="gallery"
                className="block h-full w-full rounded-lg object-cover object-center"
                src={img2}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#4152A0] via-[#A63883] to-[#ED276D] rounded-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <BsSearch className="text-white text-[40px] " />
              </div>
            </div>
          </div>
          <div className="lg:flex md:gap-3 ">
            <div className="lg:h-[230px] pb-[20px]  hover:transition relative group">
              <img
                alt="gallery"
                className="block h-full w-full rounded-lg object-cover object-center"
                src={img3}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#4152A0] via-[#A63883] to-[#ED276D] rounded-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <BsSearch className="text-white text-[40px] " />
              </div>
            </div>
            <div className="lg:h-[230px] pb-[20px] hover:transition relative group ">
              <img
                alt="gallery"
                className="block h-full w-full rounded-lg object-cover object-center"
                src={img4}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#4152A0] via-[#A63883] to-[#ED276D] rounded-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <BsSearch className="text-white text-[40px] " />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourPackages;
