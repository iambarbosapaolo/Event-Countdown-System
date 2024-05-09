import { Button } from "@/components/ui/button";
import FooterImg from "@/images/Footer.png";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
const Footer = () => {
  const redirectToFacebook = () => {
    window.location.href = "https://www.facebook.com/philchamberiloilo/";
  };
  return (
    <div>
      <div className="">
        <div className="flex lg:flex-row md:flex-row min-[320px]:flex-row max-[600px]:flex-row min-[320px]:h-[472px] max-[600px]:h-[472px] lg:h-[248px] flex-wrap h-auto justify-center items-center mx-auto">
          <img
            className="lg:h-[150.52px] lg:w-[509.52px] lg:gap-32 min-[320px]:w-[290.52px] max-[600px]:w-[290.52px] min-[320px]:mt-8 max-[600px]:mt-8 lg:mt-0"
            src={FooterImg}
            alt="About us 2"
          />
          <div className="font-semibold flex px-8 flex-col sm:text-[24px] md:text-[24px] lg:text-[24px] leading-[1.3] lg:gap-40 lg:mx-16  min-[320px]:text-[20px] max-[600px]:text-[20px]">
            vabciloilo@gmail.com
            <br /> admin@pcciiloilo.com
          </div>
          <div className="font-semibold flex px-8 flex-col sm:text-[24px] md:text-[24px] lg:text-[24px] leading-[1.3] gap-40 mx-16 min-[320px]:text-[20px] max-[600px]:text-[20px]">
            0917 120 6925
            <br /> 0962 161 2388 
          </div>
          <div className="flex px-8 flex-row  gap-4 mx-16 min-[320px]:mb-10">
            <button
              className="flex items-center justify-center lg:w-[58px] lg:h-[58px] min-[320px]:w-[75px] max-[600px]:w-[75px] min-[320px]:h-[75px] max-[600px]:h-[75px] bg-gradient-to-r from-[#31439C] to-[#BB2D7B] rounded-full"
              onClick={redirectToFacebook}
            >
              <FaFacebookF className="text-white text-xl" />
            </button>
          </div>
        </div>
      </div>
      <div className="flex sm:mt-[12] lg:flex-row min-[320px]:flex-col max-[600px]:flex-col justify-between px-20 items-center w-full lg:h-[97px]  
      bg-gradient-to-r from-[#EE2B6C] via-[#ED276D] to-[#FCB148] text-white text-center  lg:text-[20px] leading-[34.86px] lg:py-0 min-[320px]:py-6 max-[600px]:py-6 ">
        <div className="lg:max-w-[1241px] lg:mb-0 min-[320px]:mb-2 max-[600px]:mb-2">Powered by GECO Philippines</div> 
        <div className="lg:max-w-[1241px]">Designed with ❤️ Mulave Studios </div>
      </div>
    </div>
  );
};

export default Footer;
