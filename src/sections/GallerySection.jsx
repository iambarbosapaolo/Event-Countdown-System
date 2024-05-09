import img2 from "@/images/Gallery 2.png";
import img4 from "@/images/Gallery 4.png";
import img7 from "@/images/Gallery 7.png";
import img6 from "@/images/Gallery 6.png";
import img8 from "@/images/Gallery 8.png";
import img9 from "@/images/Gallery 9.png";
const GallerySection = () => {
  return (
    //container  mx-auto px-5 py-2 lg:px-32 lg:pt-24
    <div className="md:lg:flex md:lg:flex-row bg-[#E8E8E8] w-full pt-[50px] pb-[54px] md:py-5border border-solid bg-white-A700 justify-center">
      {/* -m-1 flex flex-wrap md:-m-2 */}
      <div className="mx-auto flex md:-m-2  flex-wrap ">
        {/* flex flex-col flex-wrap */}
        <div className="">
          <div className="w-[480px] h-[540px] p-1 md:p-1">
            <img
              alt="gallery"
              className="block h-full w-full rounded-lg object-cover object-center"
              src={img4}
            />
          </div>

          <div className="w-[480px] h-[270px] p-1 md:p-1">
            <img
              alt="gallery"
              className="block h-full w-full rounded-lg object-cover object-center"
              src={img7}
            />
          </div>
        </div>
        {/*flex flex-row  flex-wrap  */}
        <div className="">
          <div className="flex w-[960px] h-[270px] p-1 md:p-1">
            <img
              alt="gallery"
              class="block h-full w-full rounded-lg object-cover object-center"
              src={img2}
            />
          </div>
          <div className="flex">
            <div className="w-[480px] h-[540px] p-1 md:p-1">
              <img
                alt="gallery"
                class="block h-full w-full rounded-lg object-cover object-center"
                src={img6}
              />
            </div>
            <div className="">
              <div className="w-[480px] h-[270px] p-1 md:p-1">
                <img
                  alt="gallery"
                  className="block h-full w-full rounded-lg object-cover object-center"
                  src={img8}
                />
              </div>
              <div className="w-[480px] h-[270px] p-1 md:p-1">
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
