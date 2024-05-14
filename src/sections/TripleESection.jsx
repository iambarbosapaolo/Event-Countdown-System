import { Button } from "@/components/ui/button";
import TripleE from "@/images/About us 2.png";

const TripleESection = () => {
    return (
        <div className="sm:h-[463px] lg:h-[713px] relative bg-white flex flex-col sm:flex-row items-center sm:justify-between md:justify-center md:gap-16 lg:gap-14 xl:gap-60 xl:p-32 lg:p-16 md:p-10 p-6">
            <div>
                <img className="h-auto w-[270px] sm:h-auto sm:w-[231px] lg:auto lg:w-[324px] xl:h-auto xl:-w-[432px] max-h-[751.52px] max-w-[432px]" src={TripleE} alt="About us 2" />
            </div>
            <div className="flex flex-col gap-6 lg:gap-8 text-[12px] leading-[14.63px] lg:text-[22px] lg:leading-[26.82px] text-justify w-[336px] lg:w-[750px] xl:w-[700px]">
                <h5 className="font-bold">
                    It provides a collaborative venue for business and industry leaders and policymakers to meet and exchange ideas on current issues and business opportunities in the Visayas region, facilitated by the collaboration of three regions in the Visayas—namely Region VI (Western Visayas), Region VII (Central Visayas), and Region VIII (Eastern Visayas).
                </h5>
                <h5 className="">
                    This 2024, the 33rd VABC is hosted by the local chamber of Iloilo following the hosting of the 32nd VABC in Panglao, Bohol. The 33rd VABC in Iloilo City aims to bring together an arrange of influential figures both from public and private sectors for a dynamic convention of how business innovations could empower towards an enriched One Visayas.
                </h5>
                <a target="_blank" rel="noopener noreferrer" href="https://www.eventbrite.com/e/33rd-visayas-area-business-conference-tickets-881212539427">
                    <Button className="bg-gradient-to-r from-[#BD2C7A] to-[#F78A62] rounded-full px-8 w-full lg:w-[300px] h-[56px] lg:h-[56.45px] sm:text-[20px] sm:leading-[24.38px] lg:text-[25px] text-center lg:leading-[30.48px] font-bold text-white" variant="outline">
                        Buy Ticket
                    </Button>
                </a>
            </div>
        </div>
    );
}

export default TripleESection;