import HeroBanner from "@/sections/HeroBanner";
import Navbar from "@/components/navbar/Navbar";
import CountdownSection from "@/sections/CountdownSection";
import CarouselSection from "@/sections/CarouselSection";
import CollaborationSection from "@/sections/CollaborationSection";
import BusinessSummitSection from "@/sections/BusinessSummitSection";
import TripleESection from "@/sections/TripleESection";

const Home = () => {
    const targetDate = '2024-07-25T00:00:00';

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
            <section id="tripleE">
                <TripleESection />
            </section>

        </div>
    );
}

export default Home;