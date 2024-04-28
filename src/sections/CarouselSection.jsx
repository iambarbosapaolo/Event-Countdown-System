import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import img1 from "@/images/Gallery 1.png";
import img2 from "@/images/Gallery 2.png";
import img3 from "@/images/Gallery 3.png";

const CarouselSection = () => {
    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 1280 },
            items: 3
        },
        desktop: {
            breakpoint: { max: 1279, min: 1024 },
            items: 3
        },
        tablet: {
            breakpoint: { max: 1024, min: 768 },
            items: 2
        },
        mobile: {
            breakpoint: { max: 767, min: 640 },
            items: 1
        }
    };

    return (
        <div className="pt-[80px] pb-[60px] bg-[#E8E8E8]">
            <Carousel
                responsive={responsive}
                swipeable={true}
                draggable={false}
                infinite={true}
                autoPlay={true}
                removeArrowOnDeviceType={["tablet", "mobile"]}
                itemClass="carousel-item-padding-40-px"
            >
                <img src={img1} alt="image1" />
                <img src={img2} alt="image2" />
                <img src={img3} alt="image3" />
            </Carousel>;
        </div>
    );
}

export default CarouselSection;