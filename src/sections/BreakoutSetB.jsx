import Abigail from "@/images/BreakoutSetB/ABIGAIL MARQUEZ.png";
import Paolo from "@/images/BreakoutSetB/PAOLO CAMPOS.png";

import ReusableCard from "@/components/speakers/ReusableCard";

const BreakoutSetB = () => {
    return ( 
        <div className="h-screen relative bg-[#E8E8E8] items-center justify-center xl:py-15 lg:py-14">
            <h1 className="absolute text-[300px] leading-[100px] font-bold text-[#E1E1E1] top-[80px] right-[-64px] cursor-default select-none">Set B</h1>
            <div className="xl:container ">
                <div className="flex flex-col items-center">
                    <h1 className="font-bold text-[60px] text-[#1E1E1E] leading-[100px] mb-5 drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)]"><span className="bg-gradient-to-r from-[#F78A62] to-[#FCB148] inline-block text-transparent bg-clip-text">Breakout Room</span> Trainers - Set B</h1>
                    <div className="flex flex-row justify-center gap-20">
                        <ReusableCard
                            img={<img src={Abigail} alt="Abigail Marquez" />}
                            field="MARKETING"
                            name="ABIGAIL MARQUEZ"
                            info={<p>She is well recognized in social media during pandemic as Lumpia Queen who inspires Filipinos to cook with her unique ways of preparing well loved lumpia. She is Magna Cum Laude of University of Philippines Diliman</p>}
                        />
                        <ReusableCard
                            img={<img src={Paolo} alt="Paolo Campos" />}
                            field="STRATEGIC PARTNERSHIP"
                            name="PAOLO CAMPOS"
                            info={
                                <>
                                    <p >Founding Managing General Partner, Kaya Founders</p>
                                    <p>He is well recognized as one of the Founding Partner of Zalora and noted as an active Tech Investor and Entrepreneur among Start-ups</p>
                                </>
                            }
                        />
                    </div>

                </div>

            </div>
        </div>
     );
}
 
export default BreakoutSetB;