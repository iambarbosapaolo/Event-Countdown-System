import Event27 from "@/images/Events/Event27.png";
const EventJuly27 = () => {
  return (
    <div className="group transition-all ease-in-out duration-300 lg:hover:bg-gradient-to-r from-[#EE2B6C] to-[#FCB148] lg:hover:text-white lg:flex lg:flex-row  w-full pt-[50px] pb-[54px] md:py-5border border-solid bg-white-A700 justify-center border">
      <div className="text-center lg:flex lg:justify-center lg:basis-4/12">
        <h3 className="text-[28px] lg:text-[50px] font-bold md:text-[30px] text-[#7A7A7A] lg:group-hover:text-white duration-300">
          July 27
        </h3>
      </div>

      <div className="text-center lg:text-left  lg:basis-4/12 ">
        <h4 className="font-bold text-[22px] lg:text-[40px]">
          Post VABC Activities
        </h4>
      </div>
      <div className="hidden  lg:text-center lg:flex lg:justify-between lg:basis-4/12 lg:flex-col lg:mx-auto">
        <div>
        <img src={Event27} alt="Event" className="lg:w-full lg:max-w-[200px] lg:mx-auto lg:mt-4 lg:block lg:h-full lg:rounded-lg lg:object-cover lg:object-center" />
        </div>
        
      </div>
    </div>
  );
};

export default EventJuly27;
