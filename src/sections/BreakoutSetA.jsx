import Carlo from "@/images/BreakoutSetA/CARLO CALIMON.png";
import Jorge from "@/images/BreakoutSetA/JORGE WIENEKE.png";

import ReusableCard from "@/components/speakers/ReusableCard";

const BreakoutSetA = () => {
    return (
        <div className="sm:h-[749px] lg:h-[888px] relative sm:flex items-center justify-center xl:py-12 py-8 laptop-speakers-padding">
            <h1 className="hidden lg:block absolute text-[300px] leading-[100px] font-bold text-[#E8E8E8] top-[10px] left-[-64px] -z-10 cursor-default select-none">Set A</h1>
            <div className="xl:container laptop-container">
                <div className="flex flex-col items-center">
                    <h1 className="font-bold text-[28px] sm:block flex flex-col leading-[34.13px] lg:text-[60px] text-[#1E1E1E] lg:leading-[100px] mb-5 drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)]"><span className="bg-gradient-to-r from-[#EE2B6C] to-[#F78A62] inline-block text-transparent bg-clip-text">Breakout Room</span> Trainers - Set A</h1>
                    <div className="flex flex-col sm:flex-row sm:justify-center gap-6 sm:gap-10 lg:gap-20">
                        <ReusableCard
                            img={<img src={Carlo} alt="Carlo Calimon" />}
                            field="DIGITAL TRANSFORMATION"
                            name="CARLO CALIMON"
                            info={
                                <>
                                    <p >Director of Start-Up Village</p>
                                    <p >Recognized by Esquire Philippines as one of 60+ Movers and Shakers of Philippines Start-up Ecosystem</p>
                                </>
                            }
                        />
                        <ReusableCard
                            img={<img src={Jorge} alt="Jorge Wieneke" />}
                            field="PRODUCT INNOVATION"
                            name="JORGE WIENEKE"
                            info={
                                <>
                                    <p >One of the founders of the popular Potato Corner Brand.</p>
                                    <p >Founder of Tokyo Tempura</p>
                                    <p>GoNegosyo Angelpreneur</p>
                                    <p>Agora Awardee for Outstanding Achievement in Entrepreneurship (Small Scale)</p>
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