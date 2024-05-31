import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

// import BunnyPages from "@/images/Facilitators/BUNNY PAGES.png";
import Glendo from "@/images/Facilitators/GLEENDO DASMARINAS.png";
import Jordan from "@/images/Facilitators/JORDAN TOLEDO.png";

const Facilitators = () => {
    return (
        <div className="lg:h-[954px] relative items-center justify-center xl:py-16 py-8 laptop-facilitators-padding">
            <div className="xl:container flex flex-col justify-center items-center">
                <h1 className="bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text text-[28px] leading-[34.13px] lg:text-[60px] lg:leading-[100px] font-bold mb-5 drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)]">Facilitators</h1>
                <div className="flex flex-col w-full lg:justify-center lg:flex-row gap-10 sm:gap-14 lg:gap-10 xl:gap-20">
                    <div className="flex flex-col w-full items-center lg:w-[300px] xl:w-[375px] gap-6 sm:gap-5 header-for-card-facilitator-left">
                        <div className="w-full bg-gradient-to-r from-[#EE2B6C] to-[#F78A62] lg:rounded-[20px] h-[89px] lg:h-[68px] xl:h-[89px] flex flex-col justify-center text-center text-white text-[20px] leading-[24.38px] lg:text-[16px] lg:leading-[22px] xl:text-[20px] xl:leading-[24.38px] font-bold header-for-card-facilitator-text-left">
                            <h6 className="">MAIN PLENARY SESSION</h6><h6>FIRESIDE CHAT MODERATOR</h6>
                        </div>
                        <Card className="w-[375px] h-[543px] sm:w-[275px] sm:h-[488.89px] md:w-[318.28px] md:h-[460.88px] lg:w-full lg:h-[500px] xl:h-[543px] drop-shadow-[10px_10px_6px_rgba(0,0,0,0.08)] card-facilitator">
                            <CardContent className="p-4 pr-0">
                                {/* <img src={BunnyPages} alt="Bunny Pages" /> */}
                            </CardContent>
                            <CardHeader className="pt-0">
                                <CardTitle className="font-bold text-[20px] leading-[24.38px] text-[#1A1A1A]">BUNNY PAGES</CardTitle>
                            </CardHeader>
                            <CardContent className="text-[14px] text-[#494949] leading-[17.07px]">
                                <p>CEO of Pages Holdings</p>
                                <p>He has more than 17 brands under his company. He is a well-loved business host and trainer of Cebu.</p>
                            </CardContent>
                        </Card>

                    </div>
                    {/* <div className="flex flex-col sm:w-full lg:w-[620px] xl:w-[775px] gap-6">
                        <div className="bg-gradient-to-r from-[#F79A62] to-[#FCB148] lg:rounded-[20px] p-1 h-[108px] sm:h-[89px] lg:h-[68px] xl:h-[89px] header-for-card-facilitator-right">
                            <div className="bg-white h-full w-full text-center lg:rounded-[18px] flex items-center justify-center">
                                <h6 className="font-bold text-[20px] w-[230px] sm:w-[434px] leading-[24.38px] sm:text-[25px] sm:leading-[30.48px] lg:text-[20px] lg:leading-[24.38px] header-for-card-facilitator-text-right flex items-center lg:justify-center">BREAKOUT ROOM FACILITATORS</h6>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center sm:justify-center gap-6 card-facilitator-right">
                            <Card className="w-[375px] h-[543px] sm:w-[275px] sm:h-[488.89px] md:w-[318.28px] md:h-[460.88px] lg:h-[500px] xl:h-[543px] drop-shadow-[10px_10px_6px_rgba(0,0,0,0.08)] card-facilitator">
                                <CardContent className="p-4 pr-0">
                                    <img src={Glendo} alt="Gleendo Dasmarinas" />
                                </CardContent>
                                <CardHeader className="pt-0">
                                    <CardTitle className="font-bold text-[20px] leading-[24.38px] text-[#1A1A1A]">GLEENDO DASMARINAS</CardTitle>
                                </CardHeader>
                                <CardContent className="text-[14px] text-[#494949] leading-[17.07px]">
                                    <p>President, Concord Global Solutions Trainer, Leadership Coach, Customer Service Expert</p>
                                </CardContent>
                            </Card>
                            <Card className="w-[375px] h-[543px] sm:w-[275px] sm:h-[488.89px] md:w-[318.28px] md:h-[460.88px] lg:h-[500px] xl:h-[543px] drop-shadow-[10px_10px_6px_rgba(0,0,0,0.08)] card-facilitator">
                                <CardContent className="p-4 pr-0">
                                    <img src={Jordan} alt="Jordan Toledo" />
                                </CardContent>
                                <CardHeader className="pt-0">
                                    <CardTitle className="font-bold text-[20px] leading-[24.38px] text-[#1A1A1A]">JORDAN TOLEDO</CardTitle>
                                </CardHeader>
                                <CardContent className="text-[14px] text-[#494949] leading-[17.07px]">
                                    <p>Satellite Campus Director Ateneo Graduate School of Business</p>
                                    <p>Director, PCCI Iloilo.</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div> */}
                </div>
            </div>
        </div>
    );
}

export default Facilitators;