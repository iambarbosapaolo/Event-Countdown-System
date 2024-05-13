import DontMissOutImage from "@/images/DontMissOut.jpg";

const DontMissOut = () => {
    return (
        <div className="pt-[30px] pb-[10px] bg-[#E8E8E8] ">
            <div
                className="flex justify-center items-center sm:items-start flex-col gap-4 lg:gap-2 w-full h-[305px] lg:h-[532px] text-white text-center sm:text-start font-bold leading-[54.86px] sm:px-14 lg:px-24"
                style={{ backgroundImage: `url(${DontMissOutImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
                <div className="text-[40px] leading-[48.76px] lg:text-[60px] lg:leading-[78px] xl:text-[70px] xl:leading-[85.33px]">Don't miss out.</div>
                <div className="text-[18px] leading-[21.94px] sm:text-[25px] sm:leading-[30.48px] md:text-[32px] md:leading-[40px] lg:text-[40px] lg:leading-[48.76px] xl:text-[50px] xl:leading-[60.95px] lg:mb-4">
                    Register now to secure your spot.
                    <br /> Get your tickets today at Eventbrite!
                </div>
                <a target="_blank" rel="noopener noreferrer" href="https://www.eventbrite.com/e/33rd-visayas-area-business-conference-tickets-881212539427">
                    <button className="bg-white text-[#EE2E6B] font-bold px-4 rounded-full h-[56.45px] w-[337.6px] sm:w-[300px] text-[20px] leading-[24.38px] sm:text-[25px] sm:leading-[30.48px] flex items-center justify-center">Buy Ticket</button>
                </a>

            </div>
        </div>
    );
};

export default DontMissOut;
