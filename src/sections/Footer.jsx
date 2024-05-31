import { Button } from "@/components/ui/button";
import FooterImg from "@/images/Footer.png";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
const Footer = () => {
  const redirectToFacebook = () => {
    window.location.href = "https://www.facebook.com/philchamberiloilo/";
  };
  
  return (
    <div>
      <div className="bg-white">
        <div className="flex lg:flex-row sm:flex-row  sm:h-[150px] sm:item-center md:flex-row min-[320px]:flex-col max-[600px]:flex-col min-[320px]:h-[472px] max-[600px]:h-[472px] lg:h-[248px] min-[320px]:flex-wrap max-[600px]:flex-wrap  h-auto justify-center items-center mx-auto">
          <img
            className="2xl:h-[auto] 2xl:w-[509.52px] 2xl:gap-32 min-[320px]:w-[290.52px] max-[600px]:w-[290.52px] min-[320px]:mt-8 max-[600px]:mt-8 2xl:mt-0 sm:mt-0 sm:w-[230px]
            xl:h-[auto] xl:w-[409.52px]
            min-[1024px]:w-[229.52px] max-[1024px]:w-[209.52px] min-[1024px]:h-[auto] max-[1024px]:h-[auto] min-[1024px]:gap-4 max-[1024px]:gap-4 min-[1024px]:mx-0 max-[1024px]:mx-0"
            src={FooterImg}
            alt="About us 2"
          />
          <div className="flex min-[320px]:my-4 max-[600px]:my-4 2xl:px-8 sm:px-2 flex-col sm:text-[14px] sm:font-semibold 2xl:font-normal md:text-[24px] 2xl:text-[24px] leading-[1.3] 2xl:gap-40  2xl:mx-16 sm:mx-0  min-[320px]:text-[20px] max-[600px]:text-[20px]
          min-[1024px]:px-2 max-[1526px]:px-2 min-[1024px]:text-[18px] max-[1526px]:text-[16px] min-[1024px]:gap-4 max-[1526px]:gap-4 min-[1024px]:font-normal max-[1526px]:font-normal min-[1024px]:mx-4 max-[1526px]:mx-4 ">
            vabciloilo@gmail.com
            <br /> admin@pcciiloilo.com
          </div>
          <div className="flex  min-[320px]:my-4 max-[600px]:my-4 sm:px-2 2xl:px-8 flex-col sm:text-[14px] sm:font-semibold 2xl:font-normal md:text-[24px] 2xl:text-[24px] leading-[1.3] gap-40 2xl:mx-16 sm:mx-0 min-[320px]:text-[20px] max-[600px]:text-[20px]
          min-[1024px]:px-2 max-[1526px]:px-2 min-[1024px]:text-[18px] max-[1526px]:text-[16px] min-[1024px]:gap-4 max-[1526px]:gap-4  min-[1024px]:font-normal max-[1526px]:font-normal min-[1024px]:mx-4 max-[1526px]:mx-4">
            0917 120 6925
            <br /> 0962 161 2388 
          </div>
          <div className="flex lg:px-8 sm:px-0 flex-row  lg:gap-4 sm:gap-0 sm:mx-0 min-[320px]:mb-10
          min-[1024px]:mx-2 max-[1426px]:mx-2">
            <button
              className="flex items-center justify-center lg:w-[58px] lg:h-[58px] sm:h-[40px] sm:w-[40px] min-[320px]:w-[75px] max-[600px]:w-[75px] sm:mt-9 min-[320px]:h-[75px] max-[600px]:h-[75px] bg-gradient-to-r from-[#31439C] to-[#BB2D7B] rounded-full"
              onClick={redirectToFacebook}
            >
              <FaFacebookF className="text-white text-xl" />
            </button>
          </div>
        </div>
      </div>
      <div className="flex sm:mt-[12] xl:flex-row min-[320px]:flex-col max-[600px]:flex-col justify-between px-20 items-center w-full xl:h-[97px]  
      bg-gradient-to-r from-[#EE2B6C] via-[#ED276D] to-[#FCB148] text-white text-center  xl:text-[20px] sm:text-[14px] leading-[34.86px] xl:py-0 min-[320px]:py-6 max-[600px]:py-6 sm:flex-row min-[320px]:text-center max-[600px]:text-center 
      min-[1024px]:text-start max-[1526px]:text-start">
        <div className="lg:max-w-[1241px] lg:mb-0 min-[320px]:mb-2 max-[600px]:mb-2">Powered by <a className="hover:text-[#2F439C] transition-all ease-in-out duration-300" target="_blank" rel="noopener noreferrer" href="https://www.eventbrite.com/e/33rd-visayas-area-business-conference-tickets-881212539427">GECO Philippines Inc.</a> and PCCI - Iloilo Chapter</div> 
        <div className="lg:max-w-[1241px]">Designed with ❤️ Mulave Studios </div>
      </div>
    </div>
  );
};

export default Footer;


//2xl:h- 2xl:h-
//xl:h- xl:h-
//md:h- md:h-
//sm:h- sm:h-


