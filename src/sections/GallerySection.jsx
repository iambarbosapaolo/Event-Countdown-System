import img2 from "@/images/Gallery 2.png";
import img4 from "@/images/Gallery 4.png";
import img7 from "@/images/Gallery 7.png";
import img6 from "@/images/Gallery 6.png";
import img8 from "@/images/Gallery 8.png";
import img9 from "@/images/Gallery 9.png";
const GallerySection = () => {
  return (
    <div className="md:flex lg:flex flex-wrap md:flex-row lg:flex-row bg-[#E8E8E8] w-full lg:w-full md:w-full pt-[50px] pb-[54px]  border border-solid bg-white-A700 p-7 md:p-0 ">
      <div className="md:mx-auto lg:mx-auto md:flex lg:flex">
        <div className="">
          {/* md:w-[246px] */}
          <div className="h-[382px] pb-2 md:pt-4 md:h-[278px]  lg:w-[480px] lg:h-[540px] ">
            <img
              alt="gallery"
              className="block h-full w-full rounded-lg object-cover object-center"
              src={img4}
            />
          </div>
          {/* md:w-[246px]  */}
          <div className="h-[192px] pb-2  md:h-[138px] lg:w-[480px] lg:h-[270px] ">
            <img
              alt="gallery"
              className="block h-full w-full rounded-lg object-cover object-center"
              src={img7}
            />
          </div>
        </div>

        <div className="">
          <div className="h-[120px] pb-2 md:pt-4  md:flex lg:flex md:h-[138px]  lg:h-[270px] lg:w-[960px]">
            <img
              alt="gallery"
              className="block h-full w-full rounded-lg object-cover object-center "
              src={img2}
            />
          </div>
          <div className="md:flex lg:flex pb-2">
            <div className="h-[382px] pb-2  md:h-[278px]  lg:w-[480px] lg:h-[540px]">
              <img
                alt="gallery"
                className="block h-full w-full rounded-lg object-cover object-center"
                src={img6}
              />
            </div>
            <div className="">
              <div className="h-[191px] pb-2  md:h-[140px]  lg:w-[480px] lg:h-[270px] ">
                <img
                  alt="gallery"
                  className="block h-full w-full rounded-lg object-cover object-center"
                  src={img8}
                />
              </div>
              <div className="h-[191px] pb-2 md:h-[140px] lg:w-[480px] lg:h-[270px] ">
                <img
                  alt="gallery"
                  className="block h-full w-full rounded-lg object-cover object-center"
                  src={img9}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GallerySection;
