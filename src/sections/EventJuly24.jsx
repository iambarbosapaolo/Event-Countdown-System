import Event24 from "@/images/Events/Event24.png";
import { Button } from "@/components/ui/button";
const EventJuly24 = () => {
    return (
        <div className="group transition-all ease-in-out duration-300 lg:hover:bg-gradient-to-r from-[#EE2B6C] to-[#FCB148] lg:hover:text-white lg:flex lg:flex-row  w-full pt-[50px] pb-[54px] md:py-5 border border-solid bg-white-A700 text-center ">
            {/* lg:basis-5/12 */}
            <div className="text-center lg:flex lg:justify-center lg:basis-4/12">
                <h3 className="text-[28px] lg:text-[50px] font-bold md:text-[30px] text-[#7A7A7A] lg:group-hover:text-white transition-all ease-in-out duration-300">
                    July 24
                </h3>
            </div>
            {/* lg:basis-7/12 */}
            <div className="text-center lg:text-left lg:basis-4/12">
                <h4 className="font-bold text-[22px] lg:text-[40px]">
                    33rd VABC Chamber Golf Tournament
                </h4>
                <h4 className="text-[18px] lg:text-[30px]">
                    Iloilo Golf and Country Club, Inc.
                    <br />
                    Santa Barbara, Iloilo
                    <br />
                    Oldest golf course in SE Asia
                </h4>
                <div className="mt-5 lg:block lg:mt-5 ">
                    <a target="_blank" rel="noopener noreferrer" href="https://docs.google.com/forms/d/e/1FAIpQLScwnJwF1E3IPpgfVtJMs75SM2zgBGk7WzzDGfI4r_8oJQn1Iw/viewform">

                        <Button className="lg:bg-white text-[#EE2E6B] hover:border-none border-black h-[56.45px] w-[337.6px] lg:w-full lg:max-w-[300px] justify-center lg:mt-3 lg:mb-3  border border-solid rounded-full font-bold text-[20px] " variant="outline" >
                            <span >REGISTER NOW</span> </Button>

                    </a>
                </div>
            </div>
            <div className="lg:text-center lg:flex lg:justify-center lg:basis-4/12 lg:flex-col">
                <div className="hidden lg:flex ">
                    <img src={Event24} alt="Event" className="lg:w-full lg:max-w-[200px] lg:mx-auto lg:mt-4 lg:block lg:h-full lg:rounded-lg lg:object-cover lg:object-center" />
                </div>


            </div>
        </div>
    );
};

export default EventJuly24;
