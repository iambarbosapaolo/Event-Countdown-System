import About from "@/images/About us 1.png";

const CollaborationSection = () => {
    return (
        <div className="h-screen relative bg-white flex flex-row items-center justify-between xl:py-32 xl:pl-32 lg:py-28 lg:pl-28">
            <div className="flex flex-col w-[541px] gap-10">
                <div>
                    <h1 className="text-black xl:text-[70px] xl:leading-[85.33px] lg:text-[60px] lg:leading-[75.33px] font-bold text-start">Collaboration</h1>
                    <h1 className="text-black xl:text-[70px] xl:leading-[85.33px] lg:text-[60px] lg:leading-[75.33px] font-bold text-start">of <span className="bg-gradient-to-r from-[#FCB148] via-[#F78A62] to-[#EE2B6C] inline-block text-transparent bg-clip-text">3 regions</span></h1>
                </div>
                <div>
                    <h4 className="text-black xl:text-[30px] xl:leading-[36.57px] font-normal">
                        The <span className="font-bold">33rd VABC in Iloilo City</span> aims to <span className="font-bold">bring together an arrange of influential figures</span> both public and private sectors for a dynamic convention of how business innovations could empower towards an enriched <span className="font-bold">One Visayas</span>.
                    </h4>
                </div>
            </div>
            <div>
                <img className="" height="605px" width="854px" src={About} alt="About us" />
            </div>
        </div>
    );
}

export default CollaborationSection;