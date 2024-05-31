import Event25a from "@/images/Events/Event25a.png";
import Event25b from "@/images/Events/Event25b.png";
import Event25c from "@/images/Events/Event25c.png";
const EventJuly25 = () => {
    return (
        <div className="group transition-all ease-in-out duration-300 lg:hover:bg-gradient-to-r from-[#EE2B6C] to-[#FCB148] lg:hover:text-white lg:flex lg:flex-row  w-full pt-[50px] pb-[54px] md:py-5border border-solid bg-white-A700 justify-center border">
            {/* lg:basis-5/12 */}
            <div className="text-center lg:flex lg:justify-center lg:basis-4/12">
                <h3 className="text-[28px] lg:text-[50px] font-bold md:text-[30px] lg:group-hover:text-white text-[#7A7A7A] duration-300">
                    July 25
                </h3>
            </div>
            {/* lg:basis-7/12 */}
            <div className="text-center lg:text-left  lg:basis-4/12 ">
                <h4 className="underline font-bold text-[22px] lg:text-[40px]">
                    <a target="_blank" rel="noopener noreferrer" href="https://ilobex.com/">Iloilo Business Expo (ILOBEX)</a>
                </h4>
                <h4 className="italic  text-[18px] lg:text-[30px]">
                    Featuring brand activations, Taste Iloilo, and Iloilo Coffee Festival
                </h4>
                <h4 className="text-[18px] lg:text-[30px]">
                    10:00am
                    <br />
                    Iloilo Convention Center
                </h4>
                <div className="gap-5">
                    <br />
                    <h4 className="font-bold text-[22px] lg:text-[40px]">
                        Opening Ceremonies
                    </h4>
                    <h4 className="text-[18px] lg:text-[30px]">
                        1:00pm
                        <br />
                        Iloilo Convention Center
                        <br />
                        <br />
                        Parade of Presidents
                        <br />
                        Opening Plenary Session
                        <br />
                        Chamber Development Workshop
                    </h4>
                </div>
                <div className="gap-5">
                    <br />
                    <h4 className="font-bold text-[22px] lg:text-[40px]">
                        One Visayas Night
                    </h4>
                    <h4 className="text-[18px] lg:text-[30px]">
                        6:00pm
                        <br />
                        Iloilo Convention Center
                        <br />
                    </h4>
                </div>
            </div>
            <div className="hidden  lg:text-center lg:flex lg:justify-between lg:basis-4/12 lg:flex-col lg:mx-auto">
                <div>
                    <img
                        src={Event25a}
                        alt="Event"
                        className="lg:w-full lg:max-w-[200px] lg:mx-auto lg:mt-4 lg:block lg:h-full lg:rounded-lg lg:object-cover lg:object-center"
                    />
                </div>
                <div>
                    <img
                        src={Event25b}
                        alt="Event"
                        className="lg:w-full lg:max-w-[200px] lg:mx-auto lg:mt-4 lg:block lg:h-full lg:rounded-lg lg:object-cover lg:object-center"
                    />
                </div>
                <div>
                    <img
                        src={Event25c}
                        alt="Event"
                        className="lg:w-full lg:max-w-[200px] lg:mx-auto lg:mt-4 lg:block lg:h-full lg:rounded-lg lg:object-cover lg:object-center"
                    />
                </div>
            </div>
        </div>
    );
};

export default EventJuly25;
