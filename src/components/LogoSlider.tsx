"use client";

import { useEffect, useRef } from "react";

type Logo = { src: string; alt: string };

type LogoSliderProps = {
  logos: Logo[];
  speed: number;
  boxClassName: string;
  logoClassName: string;
  trackClassName: string;
};

export default function LogoSlider({
  logos,
  speed,
  boxClassName,
  logoClassName,
  trackClassName,
}: LogoSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let position = 0;
    let direction = -1;
    let frame = 0;

    const step = () => {
      const totalWidth = track.scrollWidth;
      const containerWidth = track.offsetWidth;
      position += speed * direction;
      if (position <= -totalWidth + containerWidth) {
        direction = 1;
      } else if (position >= 0) {
        direction = -1;
      }
      track.style.transform = `translateX(${position}px)`;
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [speed]);

  return (
    <div className="sliderContainer d-flex justify-content-center align-items-center">
      <div className={trackClassName} ref={trackRef}>
        {logos.map((logo) => (
          <div className={boxClassName} key={logo.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={logoClassName} src={logo.src} alt={logo.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}
