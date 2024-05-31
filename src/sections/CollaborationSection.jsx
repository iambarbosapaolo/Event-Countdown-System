import About from "@/images/About us 1.png";

const CollaborationSection = () => {
    return (
        <div className="sm:h-[278px] lg:h-[651px] relative bg-white sm:flex sm:flex-row sm:items-center sm:justify-between lg:gap:20 py-6 sm:py-4 sm:pl-4 md:py-4 md:pl-16 xl:py-28 xl:pl-28 2xl:py-32 2xl:pl-32 lg:py-16 lg:pl-10">
            <div className="block sm:hidden">
                <div className="flex flex-col gap-5 items-center">
                    <div className="w-full flex justify-center">
                        <img className="h-auto w-[312px] " src={About} alt="About us" />
                    </div>
                    <div className="flex flex-col items-center">
                        <h1 className="text-black font-bold text-[28px] leading-[34.13px] text-center">Collaboration</h1>
                        <h1 className="text-black font-bold text-[28px] leading-[34.13px] text-center">of <span className="bg-gradient-to-r from-[#FCB148] via-[#F78A62] to-[#EE2B6C] inline-block text-transparent bg-clip-text">3 regions</span></h1>
                    </div>
                    <div className="flex flex-col items-center w-[287px]">
                        <h4 className="text-black text-[12px] leading-[14.63px] text-center font-normal">
                            The <span className="font-bold">33rd VABC in Iloilo City</span> aims to <span className="font-bold">bring together an arrange of influential figures</span> both public and private sectors for a dynamic convention of how business innovations could empower towards an enriched <span className="font-bold">One Visayas</span>.
                        </h4>
                    </div>
                </div>
            </div>
            <div className="hidden sm:flex sm:flex-col sm:w-[332px] lg:w-[450px] xl:w-[541px] sm:gap-4 lg:gap-10">
                <div>
                    <h1 className="text-black sm:text-[40px] sm:leading-[48.76px] xl:text-[70px] xl:leading-[85.33px] lg:text-[60px] lg:leading-[75.33px] font-bold text-start">Collaboration</h1>
                    <h1 className="text-black sm:text-[40px] sm:leading-[48.76px] xl:text-[70px] xl:leading-[85.33px] lg:text-[60px] lg:leading-[75.33px] font-bold text-start">of <span className="bg-gradient-to-r from-[#FCB148] via-[#F78A62] to-[#EE2B6C] inline-block text-transparent bg-clip-text">3 regions</span></h1>
                </div>
                <div>
                    <h4 className="text-black sm:w-[287px] lg:w-full sm:text-[12px] sm:leading-[14.63px] lg:text-[20px] lg:leading-[25px] xl:text-[30px] xl:leading-[36.57px] font-normal">
                        The <span className="font-bold">33rd VABC in Iloilo City</span> aims to <span className="font-bold">bring together an arrange of influential figures</span> both public and private sectors for a dynamic convention of how business innovations could empower towards an enriched <span className="font-bold">One Visayas</span>.
                    </h4>
                </div>
            </div>
            <div className="hidden sm:block">
                <img className="sm:h-auto sm:w-[356px] lg:h-auto lg:w-[498px] xl:h-auto xl:w-[641px] 2xl:h-auto 2xl:w-[854px] max-h-[605px] max:w-[854px] collab-img" src={About} alt="About us" />
            </div>
        </div>
    );
}

export default CollaborationSection;