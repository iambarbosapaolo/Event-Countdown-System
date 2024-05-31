import Event26a from "@/images/Events/Event26a.png";
import Event26b from "@/images/Events/Event26b.png";
const EventJuly26 = () => {
  return (
    <div className="group transition-all ease-in-out duration-300 lg:hover:bg-gradient-to-r from-[#EE2B6C] to-[#FCB148] lg:hover:text-white lg:flex lg:flex-row  w-full pt-[50px] pb-[54px] md:py-5border border-solid bg-white-A700 justify-center border">
      {/* lg:basis-5/12 */}
      <div className="text-center lg:flex lg:justify-center lg:basis-4/12">
        <h3 className="text-[28px] lg:text-[50px] font-bold md:text-[30px] text-[#7A7A7A] lg:group-hover:text-white duration-300">
          July 26
        </h3>
      </div>
      {/* lg:basis-7/12 */}
      <div className="text-center lg:text-left lg:basis-4/12">
        <h4 className="font-bold text-[22px] lg:text-[40px]">
          2nd Day Plenary Session & Breakout Sessions
        </h4>
        <h4 className="text-[18px] lg:text-[30px]">
          9:00am
          <br />
          Iloilo Convention Center
        </h4>
        <div className="gap-5">
          <br />
          <h4 className="font-bold text-[22px] lg:text-[40px]">
            Iloilo Night Fellowship
          </h4>
          <h4 className="text-[18px] lg:text-[30px]">
            6:00pm
            <br />
            Iloilo Convention Center
            <br />
            <br />
            featuring Paraw Regatta Festival- Sinamba sa Regatta and DJ
            Afterparty
            <br />
          </h4>
        </div>
       
      </div>

      <div className="hidden  lg:text-center lg:flex lg:justify-between lg:basis-4/12 lg:flex-col lg:mx-auto">
        <div>
        <img src={Event26a} alt="Event" className="lg:w-full lg:max-w-[200px] lg:mx-auto lg:mt-4 lg:block lg:h-full lg:rounded-lg lg:object-cover lg:object-center" />
        </div>
        <div>
        <img src={Event26b} alt="Event" className="lg:w-full lg:max-w-[200px] lg:max-h-[200px] lg:mx-auto lg:mb-40 lg:block lg:h-full lg:rounded-lg lg:object-cover lg:object-center" />
        </div>
        
      </div>
    </div>
  );
};

export default EventJuly26;
