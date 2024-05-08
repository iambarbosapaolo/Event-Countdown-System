import { Button } from "@/components/ui/button";

const HeroBanner = () => {
    return (
        <div className="herobanner-bg w-screen h-screen flex items-center justify-center ">
            <div className="flex flex-col items-center gap-8 mx-5">
                <div className="text-center drop-shadow-[0_10px_5px_rgba(0,0,0,0.35)]">
                    <h1 className="font-bold text-[40px] leading-[48.76px] md:text-[90px] md:leading-[100px] bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text ">33rd Visayas Area</h1>
                    <h1 className="font-bold text-[40px] leading-[48.76px] md:text-[90px] md:leading-[100px] text-bannerlarge">Business Conference</h1>
                </div>
                <div className="flex flex-row gap-16 items-center">
                    <div>
                        <h3 className="md:text-[40px] md:leading-[48.76px] font-bold text-[#494949] text-end" >Empowering Business Innovations</h3>
                        <h3 className="md:text-[40px] md:leading-[48.76px] text-end font-bold text-[#494949]">for an <span style={{ color: "#bd2c7a" }}>Enriched One Visayas</span></h3>
                    </div>
                    <div className="my-auto h-14 border-r-[5px] border-[#F78A62]" />
                    <div className="flex flex-col gap-1">
                        <h4 className="font-bold md:text-3xl text-[#2D2D2D]">July 25-26, 2024</h4>
                        <h4 className="font-bold md:text-3xl text-[#7A7A7A]">Iloilo Convention Center</h4>
                    </div>
                </div>
                <div className="flex flex-row gap-8">
                    <a href="#collaboration">
                        <Button className="bg-gradient-to-r from-[#2F439C] to-[#ED276D] rounded-full md:px-8 md:h-[56.45px] md:w-[300px] font-bold text-white text-center md:text-[25px]" variant="outline" >Learn More</Button>
                    </a>
                    <a target="_blank" rel="noopener noreferrer" href="https://www.eventbrite.com/e/33rd-visayas-area-business-conference-tickets-881212539427">
                        <Button className="bg-gradient-to-r from-[#EE2B6C] via-[#F78A62] to-[#FCB148] rounded-full md:px-8 md:h-[56.45px] md:w-[300px] font-bold text-white text-center md:text-[25px]" variant="outline">Buy Ticket</Button>
                    </a>

                </div>
            </div>
        </div>
    );
}

export default HeroBanner;