import DontMissOutImage from "@/images/DontMissOut.jpg";

const DontMissOut = () => {
  const redirectToTicket = () => {
    window.location.href = "https://www.eventbrite.com/e/33rd-visayas-area-business-conference-tickets-881212539427";
  };
  return (
    <div className="pt-[30px] pb-[10px] bg-[#E8E8E8] w-screen">
      <div 
        className="flex justify-center items-start flex-col w-full lg:h-[532px] min-[320px]:h-[310px] max-[600px]:h-[310px] text-white text-start font-bold leading-[54.86px] px-24 "
        style={{ backgroundImage: `url(${DontMissOutImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="max-w-[1241px] min-[320px]:text-center max-[600px]:text-center sm:text-start mb-2 min-[320px]:text-[24px] max-[600px]:text-[40px] text-center md:text-[32px] lg:text-[70px]">Don't miss out.</div>
        <div className="max-w-[1241px] sm:text-[24px] sm:text-start min-[320px]:text-center max-[600px]:text-center lg:text-left md:text-[32px] lg:text-[50px] leading-[1.3] mb-7">
          Register now to secure your spot.
          <br /> Get your tickets today at Eventbrite!
        </div>
        <button className="bg-white text-[#EE2E6B] font-bold px-4 rounded-full h-11 w-56 flex items-center justify-center" onClick={redirectToTicket}>Buy Ticket</button>
      </div>
    </div>
  );
};

export default DontMissOut;
