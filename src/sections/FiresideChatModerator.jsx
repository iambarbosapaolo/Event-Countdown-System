import BunnyPages from "@/images/Facilitators/BUNNY PAGES.png";

const FiresideChatModerator = () => {
    return (
        <div className="sm:h-[318px] lg:h-[347.38px] xl:h-[556px] flex flex-row">
            <div className="">
                <img className="hidden sm:block sm:w-[338px] sm:max-w-[338px] lg:w-[368px] lg:max-w-[368px] xl:w-[588px] xl:max-w-[588px] h-auto" src={BunnyPages} alt="Bunny Pages" />
            </div>
            <div className="sm:px-4 lg:px-4 flex flex-col justify-center sm:gap-6 lg:gap-12 xl:w-max fireside-chat-container">
                <div className="flex flex-col sm:flex-none justify-center sm:justify-normal h-[190px] sm:h-max sm:w-max">
                    <h1 className="font-bold text-[28px] text-center sm:text-start leading-normal sm:text-[25px] lg:text-[48px] xl:text-[60px] lg:leading-normal xl:leading-normal drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)] bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text">Plenary Session</h1>
                    <h2 className="text-center sm:text-start text-[28px] leading-normal text-[#1E1E1E] sm:text-[18px] lg:text-[32px] lg:leading-normal xl:text-[50px] xl:leading-[72.86px] font-bold drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)]">Fireside Chat <br className="sm:hidden block"/> Moderator</h2>
                </div>
                <img className="sm:hidden block fireside-moderator sm:w-[338px] sm:max-w-[338px] lg:w-[368px] lg:max-w-[368px] xl:w-[588px] xl:max-w-[588px] h-auto" src={BunnyPages} alt="Bunny Pages" />
                <div className="w-[289px] mx-auto sm:mx-0 py-8 sm:w-max sm:py-0">
                    <h5 className="font-bold text-[20px] leading-normal mb-2 sm:mb-0 sm:text-[16px] lg:text-[20px] xl:text-[30px] xl:leading-normal drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)]">BUNNY PAGES</h5>
                    <h5 className="text-[14px] leading-normal sm:text-[12px] lg:text-[16px] xl:text-[25px] lg:leading-normal">CEO of Pages Holdings</h5>
                    <h5 className="text-[14px] leading-normal sm:text-[12px] lg:text-[16px] xl:text-[25px] lg:leading-normal xl:w-[661px]">He has more that 17 brands under his company. He is a well-loved business host and trainer of Cebu.</h5>
                </div>
            </div>
        </div>
    );
}

export default FiresideChatModerator;