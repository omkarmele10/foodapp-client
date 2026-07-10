import Cards from "../../Components/Cards";

import ReactSlick from "react-slick";
import React, { useEffect, useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
const Slider = ReactSlick.default ?? ReactSlick;

const SimpleNextArrow = (props) => {
    const { className, style, onClick } = props;
    return (
        <div className={className} style={{ ...style, display: "block", background: "red" }}
            onClick={onClick}>Next</div>
    )
}
const SimplePrevArrow = (props) => {
    const { className, style, onClick } = props;
    return (
        <div className={className} style={{ ...style, display: "block", background: "red" }}
            onClick={onClick}>Prev</div>
    )
}
const SpecialDishes = () => {
    const [recipies, setRecipies] = useState([])
    const slider = React.useRef(null);
    const [width, setWidth] = useState(window.innerWidth);
    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);
    useEffect(() => {
        fetch("https://foodapp-server-fs7m.onrender.com/menu")
            .then((res) => res.json())
            .then((data) => {
                const specials = data;//.filter((ele) => ele.category === "salad");// i removed popular category
                // console.log(data);
                setRecipies(specials)
            })
    }, [])
    const mobileSettings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1, // Mobile
        slidesToScroll: 1,
        initialSlide: 0,

        nextArrow: <SimpleNextArrow />,
        prevArrow: <SimplePrevArrow />,
    };
    const desktopSettings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3, // Desktop
        slidesToScroll: 1,
        initialSlide: 0,

        responsive: [
            {
                breakpoint: 640, // < 640px
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            }
        ],
        nextArrow: <SimpleNextArrow />,
        prevArrow: <SimplePrevArrow />,
    };
    return (
        <div className="section-container my-20 relative">
            <div>
                <div className="text-left">
                    <p className="subtitle">Special Dishes</p>
                    <h2 className="title md:w-[520px]">Enjoy delicious meals like never before</h2>
                </div>
                <div className="flex justify-end gap-3 mt-4 md:absolute right-3 top-16 mb-5 md:mr-30">
                    <button onClick={() => slider?.current?.slickPrev()}
                        className="btn p-2 rounded-full">
                        <FaAngleLeft className="w-8 h-8 p-1" />
                    </button>
                    <button onClick={() => slider?.current?.slickNext()}
                        className="btn p-2 rounded-full bg-blue">
                        <FaAngleRight className="w-8 h-8 p-1" />
                    </button>
                </div>
                {width < 460 ? (
                    <div>
                        <Slider ref={slider} {...mobileSettings}
                            className="  overflow-hidden mt-10">
                            {recipies.map((item, idx) => (
                                <div key={idx} className="" >
                                    <Cards item={item} />
                                </div>
                            ))}
                        </Slider>
                    </div>
                ) : (
                    <div> <Slider ref={slider} {...desktopSettings}
                        className="  overflow-hidden mt-10">
                        {recipies.map((item, idx) => (
                            <div key={idx} className="gap-4" >
                                <Cards item={item} />
                            </div>
                        ))}
                    </Slider></div>
                )}
            </div>
        </div>
    )

}
export default SpecialDishes
