import HeroBanner from "@/sections/HeroBanner";
import Navbar from "@/components/navbar/Navbar";
import CountdownSection from "@/sections/CountdownSection";
import CarouselSection from "@/sections/CarouselSection";
import CollaborationSection from "@/sections/CollaborationSection";
import BusinessSummitSection from "@/sections/BusinessSummitSection";
import TripleESection from "@/sections/TripleESection";
import CalendarOfEvents from "@/sections/CalendarOfEvents";
import EventJuly24 from "@/sections/EventJuly24";
import EventJuly25 from "@/sections/EventJuly25";
import EventJuly26 from "@/sections/EventJuly26";
import EventJuly27 from "@/sections/EventJuly27";
import ContactSection from "@/sections/ContactSection";
import PlenarySpeakers from "@/sections/PlenarySpeakers";
import BreakoutSetA from "@/sections/BreakoutSetA";
import BreakoutSetB from "@/sections/BreakoutSetB";
import Facilitators from "@/sections/Facilitators";
import GallerySection from "@/sections/GallerySection";
import BroughtYouBySection from "@/sections/BroughtYouBySection";
import DontMissOut from "@/sections/DontMissOut";
import Footer from "@/sections/Footer";
import OutstandingChamber from "../sections/OutstandingChamber";
import HostedAndPowered from "../sections/HostedAndPowered";
import FiresideChatModerator from "@/sections/FiresideChatModerator";

const Home = () => {
    const targetDate = "2024-07-25T00:00:00";

    return (
        <div className="font-montserrat">
            <section id="header">
                <Navbar />
                <HeroBanner />
            </section>
            <section id="countdown">
                <CountdownSection targetDate={targetDate} />
                <CarouselSection />
            </section>
            <section id="collaboration">
                <CollaborationSection />
            </section>
            <section id="businessSummit">
                <BusinessSummitSection />
            </section>
            <section id="tripleesection">
                <TripleESection />
            </section>
            <section id="speakers">
                <PlenarySpeakers />
                <FiresideChatModerator />
                <BreakoutSetA />
                <BreakoutSetB />
                {/* <Facilitators /> */}
            </section>
            <section id="gallerysection">
                <GallerySection />
            </section>
            <CalendarOfEvents />
            <section id="events">
                <EventJuly24 />
                <EventJuly25 />
                <EventJuly26 />
                <EventJuly27 />
            </section>
            <BroughtYouBySection />
            <HostedAndPowered />
            <OutstandingChamber />
            <DontMissOut />
            <Footer />
        </div>
    );
};

export default Home;
