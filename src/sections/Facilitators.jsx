import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import BunnyPages from "@/images/Facilitators/BUNNY PAGES.png";
import Glendo from "@/images/Facilitators/GLEENDO DASMARINAS.png";
import Jordan from "@/images/Facilitators/JORDAN TOLEDO.png";

const Facilitators = () => {
    return (
        <div className="h-screen relative items-center justify-center xl:py-15 lg:py-14">
            <div className="xl:container flex flex-col justify-center items-center">
                <h1 className="bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text text-[60px] leading-[100px] font-bold mb-5 drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)]">Facilitators</h1>
                <div className="flex flex-row gap-20">
                    <div className="flex flex-col lg:w-[375px] gap-5">
                        <div className="bg-gradient-to-r from-[#EE2B6C] to-[#F78A62] rounded-[20px] h-[89px] flex flex-col justify-center text-center text-white text-[20px] leading-[24.38px] font-bold">
                            <h6 className="">MAIN PLENARY SESSION</h6><h6>FIRESIDE CHAT MODERATOR</h6>
                        </div>
                        <Card className="w-full h-[543px] drop-shadow-[10px_10px_6px_rgba(0,0,0,0.08)]">
                            <CardContent className="p-4 pr-0">
                                <img src={BunnyPages} alt="Bunny Pages" />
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
                    <div className="flex flex-col lg:w-[775px] gap-5">
                        <div className="bg-gradient-to-r from-[#F79A62] to-[#FCB148] rounded-[20px] p-1 h-[89px] ">
                            <div className="bg-white h-full w-full text-center rounded-[18px] flex items-center justify-center">
                                <h6 className="font-bold text-[25px] leading-[30.48px]">BREAKOUT ROOM FACILITATORS</h6>
                            </div>
                        </div>
                        <div className="flex flex-row gap-6">
                            <Card className="h-[543px] drop-shadow-[10px_10px_6px_rgba(0,0,0,0.08)]">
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
                            <Card className="h-[543px] drop-shadow-[10px_10px_6px_rgba(0,0,0,0.08)]">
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
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Facilitators;