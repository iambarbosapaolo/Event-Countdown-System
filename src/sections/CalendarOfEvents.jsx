const CalendarOfEvents = () => {
  return (
    // pt-20 pb-20 bg-gradient-to-r from-[#2F439C] via-[#ED276D] to-[#FCB148] text-white text-center font-bold text-5xl
    <div className="pt-11 pb-11 md:pt-15 md:pb-15 lg:pt-20 lg:pb-20  bg-gradient-to-r from-[#2F439C] via-[#ED276D] to-[#FCB148] text-white text-center font-bold ">
      {/* md:lg:text-5xl mt-4 font-montserrat font-semibold text-center */}
      <div className="text-[20px] md:text-[28px] lg:text-[40px] ">
        Calendar of Events
      </div>
      {/* md:lg:text-7xl mt-4 font-montserrat font-bold text-center  */}
      <div className="text-[28px]  md:text-[48px] lg:text-[70px]">
        <span className="text-white">Opportunities to </span>
        <div className="-mt-2 md:-mt-3 lg:-mt-5">
          <span className="text-yellow-500">Empower </span>
          <span className="text-white">and </span>
          <span className="text-yellow-500">Inspire</span>.
        </div>
      </div>
    </div>
  );
};

export default CalendarOfEvents;
