import Jose from "@/images/PlenarySpeakers/Jose.svg";
import Karen from "@/images/PlenarySpeakers/Karen.svg";
import Marth from "@/images/PlenarySpeakers/Marth.svg";
import Vabcred from "@/images/PlenarySpeakers/vabcred.png";
import Vabcyellow from "@/images/PlenarySpeakers/vabcyellow.png";
import Vabcblue from "@/images/PlenarySpeakers/vabcblue.png";

const PlenarySpeakers = () => {
    return ( 
        
        <div className="h-screen relative bg-[#E8E8E8] items-center justify-center gap-60 xl:p-15 lg:p-14 ">
           <div className="flex justify-center">
            <div className="text-left">
                <h1 className="font-bold text-[60px] leading-[72.86px] md:text-[60px] sm:leading-[100px] bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text">Plenary</h1>
                &nbsp;
                <h1 className="font-bold text-[60px] leading-[72.86px] md:text-[60px] sm:leading-[100px] text-black inline-block bg-clip-text">Speakers</h1>
                
                <div className="card grid grid-cols-1 md:grid-cols-3 gap-5 mt-0" style={{ maxWidth: '850px' }}>
                <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center justify-center">
                <div className="relative">
                <img src={Jose} alt="Jose Rene Almendras" className="w-64 h-64 mb-4 flex-shrink-0" />
                <img src={Vabcred} alt="VABC Red" className="absolute bottom-0 left-32 w-32 h-31 mb-1 flex-shrink-0" />
                </div>
                    <p className="text-md  font-semibold" style={{ color: '#2F439C' }}>EMPOWERING BUSINESS</p>  
                    <p className="text-md  font-semibold">JOSE RENE ALMENDRAS</p>
                    <br />
                    <p className="text-gray-600" style={{ color: '#494949', fontFamily: 'Montserrat', fontSize: '14px', fontStyle: 'normal', fontWeight: 400, lineHeight: 'normal' }}>
                    President and CEO of AC Logistics Holding Corporation and Public Affairs Group Head of Ayala Corporation (AC).
                    <br />
                    <br />
                    President, Management Association of the Philippines (MAP) for 2024 (76th President).</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center justify-center">
                <div className="relative">
                <img src={Karen} alt="Jose Rene Almendras" className="w-64 h-64 mb-4 flex-shrink-0" />
                <img src={Vabcyellow} alt="VABC Yellow" className="absolute bottom-0 left-32 w-32 h-31 mb-1 flex-shrink-0" />
                </div>
                    <p className="text-md font-semibold" style={{ color: '#2F439C' }}>ENRICHING LIVES</p>  
                    <p className="text-md  font-semibold">KAREN BATUNGBACAL</p>
                    <br />
                    <p className="text-gray-600" style={{ color: '#494949', fontFamily: 'Montserrat', fontSize: '14px', fontStyle: 'normal', fontWeight: 400, lineHeight: 'normal' }}>
                    She is hailed a Mother of BPO Industry in the Philippines.
                    <br />
                    <br />
                    Partner of CEO Advisor Inc Secretary and Governor, Management Association of the Philippines Past Chairman of GICC Co-Founder, IBPAP.</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center justify-center">
                <div className="relative">
                <img src={Marth} alt="Jose Rene Almendras" className="w-64 h-64 mb-4 flex-shrink-0" />
                <img src={Vabcblue} alt="VABC Red" className="absolute bottom-0 left-32 w-32 h-31 mb-1 flex-shrink-0" />
                </div>
                    <p className="text-md font-semibold" style={{ color: '#2F439C' }}>EMBRACING INNOVATION</p>  
                    <p className="text-md font-semibold">MARTH SAZON</p>
                    <br />
                    <p className="text-gray-600" style={{ color: '#494949', fontFamily: 'Montserrat', fontSize: '14px', fontStyle: 'normal', fontWeight: 400, lineHeight: 'normal' }}>
                    President and CEO of AC Logistics Holding Corporation and Public Affairs Group Head of Ayala Corporation (AC).
                    <br />
                    <br />
                    President, Management Association of the Philippines (MAP) for 2024 (76th President).</p>
                </div>
               
               
            </div>
        </div>
        </div>
        </div>
    );
}

export default PlenarySpeakers;
