import PCOC from "@/images/PCOC.png";
import FB from "@/images/FB.png";
import IG from "@/images/IG.png";
const ContactSection = () => {
  return (
    <div className="flex flex-row w-full pt-10 pb-10 md:py-5 items-center ">
      <div className="flex justify-center basis-5/12">
        <img
          src={PCOC}
          alt="PCOC"
          // className="bg-contain  md:bg-contain sm:bg-contain size-24 y-auto  w-auto items-center lg:bg-contain"
          className="bg-contain  md:bg-contain sm:bg-contain lg:bg-contain md:size-24  md:w-auto items-center lg:size-26 lg:w-auto "
        />
      </div>

      <div className="flex-row basis-7/12  grid md:grid-cols-3 grid-cols-1 mx-10 pb-2 ">
        <div className="flex flex-row  justify-start md:gap-20 sm:gap-10">
          <h4 className="font-bold sm:text-xl text-[#2D2D2D]">
            vabciloilo@gmail.com
            <br />
            admin@pcciiloilo.com
          </h4>
        </div>
        <div className="flex flex-row  justify-start">
          <h4 className="font-bold sm:text-xl md:text-[25px] text-[#2D2D2D]">
            0917 120 6925
            <br />
            0962 161 2388
          </h4>
        </div>
        <div className="flex flex-row gap-5 justify-center">
          <div>
            <img src={FB} alt="FB" className="bg-contain size-16 w-auto " />
          </div>
          <div>
            <img src={IG} alt="IG" className="bg-contain size-16 w-auto " />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
