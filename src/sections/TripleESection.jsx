import { Button } from "@/components/ui/button";

import TripleE from "@/images/About us 2.png";

const TripleESection = () => {
    return (
        <div className="h-screen relative bg-white flex flex-row items-center justify-center gap-60 xl:p-32 lg:p-28 ">
            <div>
                <img height="751.52px" width="432px" src={TripleE} alt="About us 2" />
            </div>
            <div className="flex flex-col gap-8 text-[22px] leading-[26.82px] text-justify w-[700px]">
                <h5 className="font-bold">
                    It provides a collaborative venue for business and industry leaders and policymakers to meet and exchange ideas on current issues and business opportunities in the Visayas region, facilitated by the collaboration of three regions in the Visayas—namely Region VI (Western Visayas), Region VII (Central Visayas), and Region VIII (Eastern Visayas).
                </h5>
                <h5 className="">
                    This 2024, the 33rd VABC is hosted by the local chamber of Iloilo following the hosting of the 32nd VABC in Panglao, Bohol. The 33rd VABC in Iloilo City aims to bring together an arrange of influential figures both from public and private sectors for a dynamic convention of how business innovations could empower towards an enriched One Visayas.
                </h5>
                <a target="_blank" rel="noopener noreferrer" href="https://www.eventbrite.com/e/33rd-visayas-area-business-conference-tickets-881212539427">
                    <Button className="bg-gradient-to-r from-[#EE2B6C] via-[#F78A62] to-[#FCB148] rounded-full px-8 w-[300px] h-[56.45px] text-[25px] text-center leading-[30.48px] font-bold text-white" variant="outline">
                        Buy Ticket
                    </Button>
                </a>
            </div>
        </div>
    );
}

export default TripleESection;