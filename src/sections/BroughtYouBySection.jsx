import TripleE from "@/images/Brough you by 1.png";

const BroughtYouBySection = () => {
  return (
    <div className="broughtyouby-bg w-screen h-screen flex items-center justify-center ">
    <div className="flex flex-col items-center gap-8 mx-5">
        <div className="text-center">
            <h3 className="font-bold text-[40px] leading-[48.76px] md:leading-[48.76px] md:leading-[100px] bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text">Brought you by</h3>
            <h1 className="font-bold text-[40px] leading-[48.76px] md:text-[90px] md:leading-[100px] text-bannerlarge">Philippine Chamber</h1>
            <h1 className="font-bold text-[40px] leading-[48.76px] md:text-[90px] md:leading-[100px] text-bannerlarge">Commerce and Industry</h1>
        </div>
        <div className="flex flex-row gap-16 items-center">
            <img height="751.52px" width="1032px" src={TripleE} alt="About us 2" />
        </div>
       
    </div>
</div>
  )
}

export default BroughtYouBySection