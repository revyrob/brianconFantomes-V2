import React, { useEffect, useState } from "react";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";

const SLIDES = [
  "/images/book.webp",
  "/images/brianconNight.webp",
  "/images/gargouille1.webp",
];

const AUTOPLAY_MS = 5000;

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  // Advance automatically. Depending on currentSlide restarts the timer after
  // every change, so using the arrows always gives a full interval.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(nextSlide, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  return (
    <>
      <section className="w-[99%]">
        {/* height is in vh */}
        <div className="h-[calc(95vh_-_100px)] w-screen relative overflow-hidden ">
          <div
            className="h-full flex w-[300%] transition-all duration-1000"
            //if in vw than it pictures look best
            style={{ transform: `translate(-${currentSlide * 100}vw)` }}
          >
            <img
              className="w-screen h-full object-cover"
              src={SLIDES[0]}
              alt="book with headphones"
            ></img>
            <img
              className="w-screen h-full object-cover object-center"
              src={SLIDES[1]}
              alt="braincon night"
            ></img>
            <img
              className="w-screen h-full object-cover"
              src={SLIDES[2]}
              alt="gargouille"
            ></img>
          </div>
          <div className="absolute bottom-5 inset-x-0 flex justify-center gap-2.5">
            <div
              className="w-2 h-1 flex flex-col justify-center items-center cursor-pointer text-white mx-4 "
              onClick={prevSlide}
            >
              <ArrowBackOutlinedIcon />
            </div>
            <div
              className="w-2 h-1 flex flex-col justify-center items-center cursor-pointer text-white  mx-4"
              onClick={nextSlide}
            >
              <ArrowForwardOutlinedIcon />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Carousel;
