import { Button } from "@/components/ui/button";
import TripleE from "@/images/Brough you by 1.png";

const BroughtYouBySection = () => {
  return (
    <div className="broughtyouby-bg w-screen min-h-[835px] flex items-center justify-center ">
    <div className="flex flex-col items-center gap-5 lg:gap-8 mx-5">
        <div className="text-center">
            <h3 className="sm:mb-4 font-bold text-[20px] leading-[70px] md:text-[30px] md:leading-[48.76px] lg:text-[40px] lg:leading-[70px] bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text">Brought you by</h3>
            <h1 className="font-bold text-[26px] leading-[31.69px] md:text-[40px] md:leading-[48.76px] lg:text-[70px] lg:leading-[70px] ">Philippine Chamber</h1>
            <h1 className="font-bold text-[26px] leading-[31.69px] md:text-[40px] md:leading-[48.76px] lg:text-[70px] lg:leading-[70px] ">Commerce and Industry</h1>
        </div>
        <div className="flex flex-row gap-16 items-center">
            <img height="751.52px" width="1032px" src={TripleE} alt="About us 2" />
        </div>
        <div className="flex flex-row"> 
            <Button className="bg-gradient-to-r from-[#BD2C7A] to-[#F78A62] h-[56px] w-[336px] lg:h-[56.45px] lg:w-[300px] rounded-full sm:px-8 font-bold text-white text-center text-[20px] leading-[24.38px] lg:text-[25px] lg:leading-[30.48px]" variant="outline">Visit our website</Button>
        </div>
    </div>
</div>
  )
}

export default BroughtYouBySection