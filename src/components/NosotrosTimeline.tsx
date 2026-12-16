"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type Marker = {
  year: string;
  description: string;
  dataYear: string;
  descClass?: boolean;
};
type TimelineText = { h2: string; h3: string; text: string };

const dirs: ("up" | "down")[] = [
  "up",
  "down",
  "up",
  "down",
  "up",
  "down",
  "up",
  "down",
];

const moveClasses = ["0", "100", "200", "300", "400", "500", "600"].map(
  (p) => `move-to-${p}`
);

const ArrowSvg = () => (
  <svg
    className="svg-arrow"
    viewBox="0 -4.5 20 20"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
  >
    <g id="Page-1" strokeWidth="1" fillRule="evenodd">
      <g transform="translate(-220.000000, -6684.000000)">
        <g transform="translate(56.000000, 160.000000)">
          <path d="M164.292308,6524.36583 L164.292308,6524.36583 C163.902564,6524.77071 163.902564,6525.42619 164.292308,6525.83004 L172.555873,6534.39267 C173.33636,6535.20244 174.602528,6535.20244 175.383014,6534.39267 L183.70754,6525.76791 C184.093286,6525.36716 184.098283,6524.71997 183.717533,6524.31405 C183.328789,6523.89985 182.68821,6523.89467 182.29347,6524.30266 L174.676479,6532.19636 C174.285736,6532.60124 173.653152,6532.60124 173.262409,6532.19636 L165.705379,6524.36583 C165.315635,6523.96094 164.683051,6523.96094 164.292308,6524.36583"></path>
        </g>
      </g>
    </g>
  </svg>
);

export default function NosotrosTimeline() {
  const t = useTranslations("nosotros");
  const markers = (t.raw("timelineMarkers") as Marker[]).map((m, i) => ({
    ...m,
    dir: dirs[i] ?? "up",
  }));
  const texts = t.raw("timelineTexts") as Record<string, TimelineText>;
  const seeMore = t("seeMore");

  const [position, setPosition] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const move = (amount: number) => {
    setPosition((prev) => {
      const next =
        (((amount + prev) % moveClasses.length) + moveClasses.length) %
        moveClasses.length;
      return Math.max(next, 0);
    });
  };

  const moveClass = moveClasses[position];
  const data = selected ? texts[selected] : null;

  return (
    <>
      <div className="timeline-container">
        <button className="left-arrow-button" onClick={() => move(-1)}>
          <ArrowSvg />
        </button>

        <div className="timeline">
          {markers.map((m, i) => (
            <div key={i} className={`year-marker ${m.dir} ${moveClass}`}>
              <div className="circle"></div>
              <div className="year-marker-content">
                <span className="year">{m.year}</span>
                <span className={`description${m.descClass ? " desc" : ""}`}>
                  {m.description}
                </span>
                <button
                  className="see-more"
                  onClick={() => setSelected(m.dataYear)}
                >
                  {seeMore}
                </button>
              </div>
            </div>
          ))}
        </div>

        <button className="right-arrow-button" onClick={() => move(1)}>
          <ArrowSvg />
        </button>
      </div>

      <div
        id="display-text"
        className="display-text"
        style={{ display: data ? "block" : "none" }}
      >
        {data && (
          <>
            <h2>{data.h2}</h2>
            <h3>{data.h3}</h3>
            <p>{data.text}</p>
          </>
        )}
      </div>
    </>
  );
}
