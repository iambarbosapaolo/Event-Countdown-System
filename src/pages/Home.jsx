import HeroBanner from "@/sections/HeroBanner";
import Navbar from "@/components/navbar/Navbar";
import CountdownSection from "@/sections/CountdownSection";

const Home = () => {
    const targetDate = '2024-07-25T00:00:00';

    return ( 
        <div className="font-montserrat">
            <Navbar />
            <HeroBanner />
            <CountdownSection targetDate={targetDate}/>
        </div>
     );
}
 
export default Home;