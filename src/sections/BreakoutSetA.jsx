import Carlo from "@/images/BreakoutSetA/CARLO CALIMON.png";
import Jorge from "@/images/BreakoutSetA/JORGE WIENEKE.png";
import LogoBlue from "@/images/BreakoutSetA/LOGO BLUE.png"
import Lance from "@/images/BreakoutSetA/Dr. Lance Tan.png"

import ReusableCard from "@/components/speakers/ReusableCard";

const BreakoutSetA = () => {
    return (
        <div className="bg-[#E8E8E8] sm:h-[749px] lg:h-[888px] relative sm:flex items-center justify-center xl:py-12 py-8 laptop-speakers-padding">
            <h1 className="hidden lg:block absolute text-[300px] leading-[100px] font-bold text-[#E1E1E1] top-[80px] left-[-64px]  cursor-default select-none">Set A</h1>
            <div className="xl:container laptop-container">
                <div className="flex flex-col items-center">
                    <h1 className="font-bold text-[28px] sm:block flex flex-col leading-[34.13px] lg:text-[60px] text-[#1E1E1E] lg:leading-[100px] mb-5 drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)]"><span className="bg-gradient-to-r from-[#EE2B6C] to-[#F78A62] inline-block text-transparent bg-clip-text">Breakout Room</span> Trainers - Set A</h1>
                    <div className="flex flex-col sm:flex-row sm:justify-center gap-6 sm:gap-10 lg:gap-20">
                        <ReusableCard
                            img={<img src={Lance} alt="Lance Tan" />}
                            field="INNOVATION: THE BUSINESS OF CREATIVES"
                            name="DR. LANCE TAN"
                            info={
                                <>
                                    <li>President, Philippine Amusement and Entertainment Corporation</li>
                                </>
                            }
                        />
                        <ReusableCard
                            img={<img src={LogoBlue} alt="TBA" />}
                            field="STARTUP: INCUBATE AND ACCELERATE"
                            name="TO BE ANNOUNCED SOON"
                            info={
                                <>
                                    
                                </>
                            }
                        />
                    </div>

                </div>

            </div>
        </div>
    );
}

export default BreakoutSetA;