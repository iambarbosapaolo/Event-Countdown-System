import React, { useState, useRef, useEffect } from "react";
import { BsSearch } from "react-icons/bs";
import img1 from "@/images/TourPackages/Tour Packages - EON TRAVEL AND TOURS-2.png";
import img2 from "@/images/TourPackages/Tour Packages - EON TRAVEL AND TOURS-3.png";
import img3 from "@/images/TourPackages/Tour Packages - EON TRAVEL AND TOURS-4.png";
import img4 from "@/images/TourPackages/Tour Packages - EON TRAVEL AND TOURS-5.png";
import TPBG from "@/images/TourPackages/BGTourPackage.png";

const TourPackages = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const modalRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        handleCloseModal();
      }
    };

    if (isModalOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isModalOpen]);

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  return (
    <div
      className="relative lg:h-[575px] md::h-[754px] bg-cover bg-center  flex items-center justify-center"
      style={{
        backgroundImage: `url(${TPBG})`,
      }}
    >
      <div className="flex flex-col gap-8 mx-5 my-10  ">
        <div className="text-center md:text-left md:items-left lg:text-left lg:items-left">
          <h3 className="font-bold text-[28px] leading-[70px] md:text-[30px] md:leading-[48.76px] lg:text-left lg:text-[40px] lg:leading-[70px] bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text">
            Tour Packages
          </h3>

          <p className="text-[16px] md:text-[22px] lg:text-[22px]">
            For bookings of tour packages, please contact Eon Travel
            <span className="hidden lg:block"></span>
            and Tours through their mobile number
            <span className="text-blue-500"> 0917 624 4023</span>
            <span className="hidden lg:block"></span>
            or email address,
            <span className="text-blue-500"> sales.travel@eongroup.com.ph</span>
            .
          </p>
        </div>
        <div className="w-full md:flex md:gap-3 md:justify-between lg:justify-center lg:flex lg:flex-row md:mx-auto">
          <div className="lg:flex md:gap-3">
            <div
              className="lg:h-[230px] pb-[20px] hover:transition relative group"
              onClick={() => handleImageClick(img1)}
            >
              <img
                alt="gallery"
                className="block h-full w-full rounded-lg object-cover object-center cursor-pointer"
                src={img1}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#4152A0] via-[#A63883] to-[#ED276D] rounded-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <BsSearch className="text-white text-[40px]" />
              </div>
            </div>
            <div
              className="lg:h-[230px] pb-[20px] hover:transition relative group"
              onClick={() => handleImageClick(img2)}
            >
              <img
                alt="gallery"
                className="block h-full w-full rounded-lg object-cover object-center cursor-pointer"
                src={img2}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#4152A0] via-[#A63883] to-[#ED276D] rounded-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <BsSearch className="text-white text-[40px]" />
              </div>
            </div>
          </div>
          <div className="lg:flex md:gap-3">
            <div
              className="lg:h-[230px] pb-[20px] hover:transition relative group"
              onClick={() => handleImageClick(img3)}
            >
              <img
                alt="gallery"
                className="block h-full w-full rounded-lg object-cover object-center cursor-pointer"
                src={img3}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#4152A0] via-[#A63883] to-[#ED276D] rounded-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <BsSearch className="text-white text-[40px]" />
              </div>
            </div>
            <div
              className="lg:h-[230px] pb-[20px] hover:transition relative group"
              onClick={() => handleImageClick(img4)}
            >
              <img
                alt="gallery"
                className="block h-full w-full rounded-lg object-cover object-center cursor-pointer"
                src={img4}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#4152A0] via-[#A63883] to-[#ED276D] rounded-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 ">
                <BsSearch className="text-white text-[40px]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-50">
          <div ref={modalRef} className="relative">
            <button
              className="absolute top-2 right-2 text-white text-2xl"
              onClick={handleCloseModal}
            >
              &times;
            </button>
            <img
              alt="gallery"
              src={selectedImage}
              className="rounded-lg max-h-[90vh] max-w-[90vw]"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TourPackages;
