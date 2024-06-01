import React from "react";
import { Button } from "@/components/ui/button";

const OutstandingChamber = () => {
    return (
        <div className="bg-[#E8E8E8]">
            <div className="sm:container mx-2 sm:mx-0">
                <div className="bg-white rounded-[20px] flex flex-col items-center p-4 sm:p-10 lg:p-16 gap-4 sm:gap-5 lg:gap-8">
                    <h3 className="text-[16px] w-[313px] sm:w-full sm:text-[25px] lg:text-[35px] lg:w-[779px] text-bold leading-normal font-bold text-center text-black ">2023 Most Outstanding Chamber in the Visayas and of the Philippines</h3>
                    <p className="text-[14px] text-black sm:text-[18px] lg:text-[30px] leading-normal text-justify">The Philippine Chamber of Commerce and Industry – Iloilo Chapter (PCCI Iloilo) is a key business organization dedicated to promoting economic growth and development in Iloilo. It runs over 10 programs aimed at highlighting and boosting business opportunities, providing market access, and offering capacity development for MSMEs and other Ilonggo businesses. PCCI Iloilo also holds key roles and memberships in governmental development councils, influencing policy-making on innovation, investments, public-private partnerships (PPP), trade, and more. In 2023, PCCI Iloilo was recognized as the Most Outstanding Chamber in both the Visayas and the Philippines, reflecting its significant impact and leadership in the local business community. PCCI Iloilo plays a significant role in fostering collaboration between the business sector and local government, aiming to create a conducive environment for investment and innovation in Iloilo City and Province.</p>
                    <a className="hidden w-full sm:flex justify-start" target="_blank" rel="noopener noreferrer" href="https://pcciiloilo.com/">
                        <Button className="w-[300px] py-6 rounded-[100px] text-[25px] font-bold text-white text-center leading-normal bg-gradient-to-r from-[#BD2C7A] to-[#F78A62]" variant="outline">Visit our website</Button>
                    </a>
                    <a className="sm:hidden block" target="_blank" rel="noopener noreferrer" href="https://pcciiloilo.com/">
                        <Button className="w-[300px] py-6 rounded-[100px] text-[25px] font-bold text-white text-center leading-normal bg-gradient-to-r from-[#BD2C7A] to-[#F78A62]" variant="outline">Visit our website</Button>
                    </a>

                </div>
            </div>
        </div>
        // <div className="w-screen h-screen flex items-center justify-center p-5 bg-gray-200">
        //   <div class="rounded-[20px] overflow-hidden shadow-lg bg-white
        //   w-max m-5
        //   2xl:h-[800px] xl:h-[550px] md:h-[850px] lg:h-[650px] min-[320px]:h-[920px] min-[375px]:h-[890px] min-[450px]:h-[750px] min-[500px]:h-[670px] min-[600px]:h-[550px]" > 
        //     <div class="px-6 py-4">
        //       <div class="font-bold text-xl mb-2 text-center 
        //         2xl:text-[45px]  2xl:mt-8 2xl:leading-normal 
        //         xl:text-[35px] xl:leading-normal 
        //         md:text-[35px] md:leading-normal md:mt-8
        //         sm:mt-0">2023 Most Outstanding Chamber<br></br> in the Visayas and of the Philippines</div>
        //       <p class="text-gray-700  mt-8 
        //       2xl:text-[30px] 
        //       xl:text-[20px]
        //       md:text-[20px] md:leading-normal
        //       min-[320px]:text-[14px]">
        //       The Philippine Chamber of Commerce and Industry – Iloilo Chapter (PCCI Iloilo) is a key business organization dedicated to promoting economic growth and development in Iloilo. It runs over 10 programs aimed at highlighting and boosting business opportunities, providing market access, and offering capacity development for MSMEs and other Ilonggo businesses. PCCI Iloilo also holds key roles and memberships in governmental development councils, influencing policy-making on innovation, investments, public-private partnerships (PPP), trade, and more. In 2023, PCCI Iloilo was recognized as the Most Outstanding Chamber in both the Visayas and the Philippines, reflecting its significant impact and leadership in the local business community. PCCI Iloilo plays a significant role in fostering collaboration between the business sector and local government, aiming to create a conducive environment for investment and innovation in Iloilo City and Province.
        //       </p>
        //     </div>
        //     <div class="px-6 pt-4 pb-2">
        //     <Button className="bg-gradient-to-r from-[#EE2B6C] via-[#F78A62] to-[#FCB148] 
        //         min-[320px]:h-[46.45px] max-[600px]:h-[46.45px] min-[320px]:w-full max-[600px]:w-[300px] mb-8
        //         rounded-full md:px-8 md:h-[46.45px] md:w-[300px] font-bold text-white text-center md:text-[20px]" variant="outline">Visit our website</Button>

        //     </div>
        //   </div>
        // </div>
    );
};

export default OutstandingChamber;
