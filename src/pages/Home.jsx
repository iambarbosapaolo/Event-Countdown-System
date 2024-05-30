import HeroBanner from "@/sections/HeroBanner";
import Navbar from "@/components/navbar/Navbar";
import CountdownSection from "@/sections/CountdownSection";
import CarouselSection from "@/sections/CarouselSection";
import CollaborationSection from "@/sections/CollaborationSection";
import BusinessSummitSection from "@/sections/BusinessSummitSection";
import TripleESection from "@/sections/TripleESection";
import BroughtYouBySection from "@/sections/BroughtYouBySection";
import DontMissOut from "@/sections/DontMissOut";
import Footer from "@/sections/Footer";
import OutstandingChamber from "../sections/OutstandingChamber";
import HostedAndPowered from "../sections/HostedAndPowered";

const Home = () => {
    const targetDate = '2024-07-25T00:00:00';

    return ( 
        <div className="font-montserrat bg-gray-200">
            <Navbar />
            <HeroBanner />
            <CountdownSection targetDate={targetDate}/>
            <CarouselSection />
            <CollaborationSection />
            <BusinessSummitSection />
            <TripleESection />
            <BroughtYouBySection/>
            <HostedAndPowered/>
            <OutstandingChamber/>
            <DontMissOut/>
            <Footer/>
        </div>
     );
}
 
export default Home;