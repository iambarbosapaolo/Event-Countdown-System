import BunnyPages from "@/images/Facilitators/Bunny Pages.png";

const FiresideChatModerator = () => {
    return (
        <div className="sm:h-[318px] lg:h-[347.38px] xl:h-[556px] flex flex-row">
            <div className="">
                <img className="sm:w-[338px] sm:max-w-[338px] lg:w-[368px] lg:max-w-[368px] xl:w-[588px] xl:max-w-[588px] h-auto" src={BunnyPages} alt="Bunny Pages" />
            </div>
            <div className="sm:px-4 lg:px-4 flex flex-col justify-center sm:gap-6 lg:gap-12 xl:w-max fireside-chat-container">
                <div>
                    <h1 className="font-bold sm:text-[25px] lg:text-[48px] xl:text-[60px] lg:leading-normal xl:leading-normal drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)] bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text">Plenary Session</h1>
                    <h2 className="text-[#1E1E1E] sm:text-[18px] lg:text-[32px] lg:leading-normal xl:text-[50px] xl:leading-[72.86px] font-bold drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)]">Fireside Chat Moderator</h2>
                </div>
                <div>
                    <h5 className="font-bold sm:text-[16px] lg:text-[20px] xl:text-[30px] xl:leading-normal drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)]">BUNNY PAGES</h5>
                    <h5 className="sm:text-[12px] lg:text-[16px] xl:text-[25px] lg:leading-normal">CEO of Pages Holdings</h5>
                    <h5 className="sm:text-[12px] lg:text-[16px] xl:text-[25px] lg:leading-normal xl:w-[661px]">He has more that 17 brands under his company. He is a well-loved business host and trainer of Cebu.</h5>
                </div>
            </div>
        </div>
    );
}

export default FiresideChatModerator;