import Jose from "@/images/PlenarySpeakers/Jose Rene Almendras.png";
import Karen from "@/images/PlenarySpeakers/Ms. Karen Batungbacal.png";
import Marth from "@/images/PlenarySpeakers/Marth Sazon.png";
import LogoBlue from "@/images/PlenarySpeakers/LOGO BLUE.png"

import ReusableCard from "@/components/speakers/ReusableCard";

const PlenarySpeakers = () => {
    return (

        <div className="relative bg-[#E8E8E8] xl:py-12 py-8 laptop-speakers-padding">
            <div className="lg:container xl:!container h-full laptop-container flex flex-col justify-center">
                <h1 className="font-bold lg:text-[60px] lg:leading-[72.86px] text-[28px] text-center sm:text-left leading-[34.13px] sm:ml-6 mb-5 drop-shadow-[0_10px_5px_rgba(0,0,0,0.25)]"><span className="bg-gradient-to-r from-[#2F439C] to-[#ED276D] inline-block text-transparent bg-clip-text">Plenary</span> Speakers</h1>
                <div className="flex flex-col sm:grid sm:grid-cols-2 sm:grid-rows-2 gap-6 sm:gap-8 items-center sm:justify-items-center sm:grid-flow-row lg:flex lg:flex-row  lg:justify-center xl:justify-between overflow-visible">
                    <ReusableCard
                        img={<img src={Jose} alt="Jose Rene Almendras" />}
                        field="EMPOWERING BUSINESS"
                        name="JOSE RENE ALMENDRAS"
                        info={
                            <>
                                <li>2024 President of the Management Association of the Philippines (MAP)</li>
                                <li>Former Energy Secretary</li>
                                <li>Former Cabinet Secretary</li>
                                <li>Former Foreign Affairs Secretary</li>
                            </>
                        }
                    />
                    <ReusableCard
                        img={<img src={Karen} alt="Karen Batungbacal" />}
                        field="ENRICHING LIVES"
                        name="KAREN BATUNGBACAL"
                        info={
                            <>
                                <li>Hailed as the Mother of BPO Industry in the Philippines</li>
                                <li>Partner of CEO Advisor Inc</li>
                                <li>Secretary and Governor, Management Association of the Philippines</li>
                                <li>Past Chairman of GICC</li>
                                <li>Co-Founder, IBPAP</li>
                            </>
                        }
                    />
                    <ReusableCard
                        img={<img src={LogoBlue} alt="TBA" />}
                        field="EMBRACING INNOVATION"
                        name="TO BE ANNOUNCED SOON"
                        info={
                            <>
                               
                            </>
                        }
                    />
                </div>
            </div>


            {/* <div className="flex justify-center">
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
            </div> */}
        </div>
    );
}

export default PlenarySpeakers;
