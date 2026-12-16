"use client";

import { useState } from "react";

type CollapsibleProps = {
  title: React.ReactNode;
  children: React.ReactNode;
  innerClassName?: string;
  ulClassName?: string;
};

export default function Collapsible({
  title,
  children,
  innerClassName = "divButtonList d-flex flex-column justify-content-center align-items-center w-50 py-2",
  ulClassName = "ulList text-start w-100 p-3",
}: CollapsibleProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-100 d-flex flex-column justify-content-center align-items-center colorBlue">
      <div className={innerClassName}>
        <button
          className="colorBlue buttonBorder fw-bold w-100 text-start p-2 bg-transparent"
          type="button"
          onClick={() => setOpen((v) => !v)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="imageTriangle p-1"
            src={
              open
                ? "/Images/triangule down Nosotros.png"
                : "/Images/triangule right Nosotros.png"
            }
            alt="triangule"
          />
          {title}
        </button>
        <ul className={ulClassName} style={{ display: open ? "block" : "none" }}>
          {children}
        </ul>
      </div>
    </div>
  );
}
