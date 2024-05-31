import { Button } from "@/components/ui/button";

const HeroBanner = () => {
    return (
        <div className="herobanner-bg w-screen min-h-[835px] flex items-center justify-center ">
            <div className="flex flex-col items-center gap-4 lg:gap-6 xl:gap-8 lg:mx-5">
                <div className="text-center drop-shadow-[0_10px_5px_rgba(0,0,0,0.35)]">
                    <h1 className="font-bold text-[28px] leading-[34.13px] sm:text-[40px] sm:leading-[48.76px] lg:text-[70px] lg:leading-[85px] xl:text-[85px] xl:leading-[95px] 2xl:text-[90px] 2xl:leading-[100px] bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text ">33rd Visayas Area</h1>
                    <h1 className="font-bold text-[28px] leading-[34.13px] sm:text-[40px] sm:leading-[48.76px] lg:text-[70px] lg:leading-[85px] xl:text-[85px] xl:leading-[95px] 2xl:text-[90px] 2xl:leading-[100px] text-bannerlarge">Business Conference</h1>
                </div>
                <div className="flex flex-col lg:flex-row gap-4 sm:gap-2 lg:gap-12 xl:gap-14 items-center">
                    <div>
                        <h3 className="lg:text-[26px] sm:text-[16px] sm:leading-[19.5px] lg:leading-[38px] xl:text-[32px] xl:leading-[42px] 2xl:text-[40px] 2xl:leading-[48.76px] font-bold text-[#494949] lg:text-end text-center" >Empowering Business Innovations</h3>
                        <h3 className="lg:text-[26px] sm:text-[16px] sm:leading-[19.5px] lg:leading-[38px] xl:text-[32px] xl:leading-[42px] 2xl:text-[40px] 2xl:leading-[48.76px] lg:text-end text-center font-bold text-[#494949]">for an <span style={{ color: "#bd2c7a" }}>Enriched One Visayas</span></h3>
                    </div>
                    <div className="my-auto lg:h-12 xl:h-14 border-r-[5px] border-[#F78A62]" />
                    <div className="flex flex-col xl:gap-1">
                        <h4 className="font-bold text-[25px] leading-[30.48px] lg:text-[26px] lg:leading-[38px] xl:text-[32px] xl:leading-[40px] 2xl:text-[40px] 2xl:leading-[48.76px] text-[#2D2D2D] text-center lg:text-start">July 25-26, 2024</h4>
                        <h4 className="font-bold text-[16px] leading-[19.5px] lg:text-[26px] lg:leading-[38px] xl:text-[32px] xl:leading-[40px] 2xl:text-[40px] 2xl:leading-[48.76px] text-[#7A7A7A] text-center">Iloilo Convention Center</h4>
                    </div>
                </div>
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-8">
                    <a href="#collaboration">
                        <Button className="bg-gradient-to-r from-[#2F439C] to-[#BD2C7A] rounded-full md:px-4 lg:px-8 h-[56px] lg:h-[56.45px] w-[336px] lg:w-[300px] font-bold text-white text-center sm:text-[20px] lg:text-[25px]" variant="outline" >Learn More</Button>
                    </a>
                    <a target="_blank" rel="noopener noreferrer" href="https://www.eventbrite.com/e/33rd-visayas-area-business-conference-tickets-881212539427">
                        <Button className="bg-gradient-to-r from-[#BD2C7A] to-[#F78A62] rounded-full md:px-4 lg:px-8 h-[56px] lg:h-[56.45px] w-[336px] lg:w-[300px] font-bold text-white text-center sm:text-[20px] lg:text-[25px]" variant="outline">Buy Ticket</Button>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default HeroBanner;