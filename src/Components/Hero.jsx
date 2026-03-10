import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { api } from '../api/axios';

const fallbackSlides = [
    { subtitle: "Best Furniture For Your Castle....", title: "New Furniture Collection Trends in 2024", description: "Discover quality furniture for your home.", image: '/chh.png', highlight: "50% off" },
    { subtitle: "Luxurious & Comfortable...", title: "Modern Sofa Set For Your Living Room", description: "Premium sofa collection designed for comfort.", image: '/chair1.png', highlight: "30% off" },
];

function Hero() {
    const [slides, setSlides] = useState(fallbackSlides);
    const images = { lamp: '/lampp.png' };

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const res = await api.get('/banner');
                const data = res.data?.data || [];
                if (data.length > 0) {
                    setSlides(data.map((b) => ({
                        subtitle: b.quote || b.title,
                        title: b.title,
                        description: b.description || '',
                        image: b.image || b.product?.image || '/chair1.png',
                        highlight: b.quote?.includes('%') ? b.quote : 'Shop Now',
                    })));
                }
            } catch {
                // keep fallback
            }
        };
        fetchBanners();
    }, []);

    const settings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        pauseOnHover: false,
        arrows: false,
        appendDots: dots => (
            <div className="absolute bottom-8 w-full">
                <ul className="flex justify-center gap-3"> {dots} </ul>
            </div>
        ),
        customPaging: i => (
            <div className="w-3 h-3 border border-[#FB2E86] rotate-45 transition-all duration-300 hover:bg-[#FB2E86] cursor-pointer"></div>
        )
    };

    return (
        <div className="bg-[#F2F0FF] relative overflow-hidden min-h-[600px] md:min-h-[780px] font-['Josefin_Sans',sans-serif]">
            <div className="absolute top-0 left-0 hidden lg:block z-20 pointer-events-none">
                <img src={images.lamp} alt="Decorative Lamp" className="w-[250px] md:w-[350px] lg:w-[380px] h-auto object-contain -ml-16 md:-ml-20 lg:-ml-24" style={{ marginTop: '-40px' }} />
            </div>

            <Slider {...settings}>
                {slides.map((slide, index) => (
                    <div key={index} className="outline-none">
                        <div className="py-20 md:py-32 relative">
                            <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row items-center">
                                <div className="md:w-[60%] z-10 relative pt-10 md:pt-0 md:pl-28">
                                    <div className="hidden lg:block absolute -left-12 top-[65%]">
                                        <div className="w-3.5 h-3.5 rounded-full bg-[#FB2E86]"></div>
                                    </div>
                                    <p className="text-[#FB2E86] font-bold text-base md:text-[17px] mb-4">{slide.subtitle}</p>
                                    <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-[53px] font-extrabold text-black leading-[1.1] mb-8 max-w-[600px]">{slide.title}</h1>
                                    <p className="text-[#8A8FB9] text-base md:text-[17px] mb-10 max-w-[550px] leading-relaxed font-medium">{slide.description}</p>
                                    <Link to="/shop" className="bg-[#FB2E86] text-white px-10 py-4 font-bold rounded-sm hover:bg-[#e02676] transition-all duration-300 inline-block text-lg tracking-wide uppercase sm:normal-case">Shop Now</Link>
                                </div>
                                <div className="md:w-[40%] mt-12 md:mt-0 relative flex justify-center">
                                    <div className="absolute bg-[#ECD2FA] rounded-full w-[380px] h-[380px] md:w-[450px] md:h-[450px] -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
                                    <div className="absolute bg-[#F2F0FF] border-[40px] border-[#ECD2FA] rounded-full w-[400px] h-[400px] md:w-[520px] md:h-[520px] -z-20 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
                                    <img src={slide.image} alt={slide.title} className="w-full max-w-[350px] md:max-w-[500px] object-contain relative z-10 animate-float drop-shadow-2xl" />
                                    <div className="absolute top-0 right-4 md:-top-6 md:right-10 bg-[#00C1FE] text-white w-20 h-20 md:w-28 md:h-28 flex flex-col items-center justify-center font-bold z-20 shadow-lg text-center leading-tight custom-blob-shape">
                                        <span className="text-xl md:text-3xl">{slide.highlight.split(' ')[0] || 'Off'}</span>
                                        <span className="text-[10px] md:text-sm uppercase tracking-tighter">{slide.highlight.split(' ')[1] || ''}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>

            <style>{`
                @keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-20px); } 100% { transform: translateY(0px); } }
                .animate-float { animation: float 6s ease-in-out infinite; }
                .slick-dots li.slick-active div { background-color: #FB2E86 !important; }
                .custom-blob-shape { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; }
            `}</style>
        </div>
    );
}

export default Hero;
